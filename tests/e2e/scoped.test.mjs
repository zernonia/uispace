// @uispace/theme with no data-us on <html>, as in a project with another UI library: uispace
// components look the same, and parts of the other library with the same data-slot names are left alone.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { FRAMEWORKS } from './shared.mjs'

import.meta.glob(['../../scripts/scope-theme.mjs', '../../packages/core/src/escape.ts', '../../scripts/generate.mjs', '../../packages/theme/src/{tokens,controls,focus,index}.css'])

let b
beforeAll(async () => { b = await startBrowser(); await b.page.setViewport({ width: 1280, height: 900 }) })
afterAll(() => b.close())

const FOREIGN = ['button', 'badge', 'input', 'item', 'card', 'checkbox', 'table', 'kbd', 'alert', 'field', 'empty', 'status']
const LOOK = ['color', 'backgroundColor', 'borderTopWidth', 'borderTopLeftRadius', 'paddingTop', 'paddingLeft', 'fontSize', 'fontWeight', 'boxShadow', 'cursor']
const page = async (fw, c, scoped, dark = false) => {
  await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}${scoped ? '&scoped' : ''}`))
  await b.page.waitForSelector('body[data-ready]')
  await b.page.addStyleTag({ content: 'body,.demo,.frame,.frame :not([data-us]:not(html), [data-us]:not(html) *){font:14px/1.5 Arial!important;color:#345!important}' })
  if (dark) await b.page.evaluate(() => document.documentElement.classList.add('dark'))
  await wait(700)
}
const looks = () => b.page.$$eval('.frame [data-us], .frame [data-us] *', (l, P) => l.map((e) => [e.dataset.slot ?? e.tagName, ...P.map((k) => getComputedStyle(e)[k])].join(' ')), LOOK)

test('another library’s parts and variables keep what they had', async () => {
  const read = (names) => {
    const out = {}
    for (const n of names) {
      const e = document.createElement(n === 'button' ? 'button' : 'div')
      e.dataset.slot = n
      e.dataset.variant = 'default'
      document.body.append(e)
      const bare = document.createElement(e.tagName)
      document.body.append(bare)
      const [x, y] = [getComputedStyle(e), getComputedStyle(bare)]
      out[n] = [...x].filter((k) => !/^(block|inline|height|width|perspective|transform)/.test(k) && x.getPropertyValue(k) !== y.getPropertyValue(k))
      e.remove()
      bare.remove()
    }
    return { out, primary: getComputedStyle(document.documentElement).getPropertyValue('--ui-primary') }
  }
  await page('react', 'dock', true)
  const r = await b.page.evaluate(read, FOREIGN)
  assert.deepEqual(Object.entries(r.out).filter(([, l]) => l.length), [])
  assert.equal(r.primary, '', 'and :root has no uispace variables')
  // With data-us on <html> they are dressed: the check above can fail.
  await page('react', 'dock', false)
  assert.ok((await b.page.evaluate(read, FOREIGN)).out.button.length > 5)
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: uispace components look the same, popups too`, async () => {
    const c = 'rating-summary,stat-card,phone-input,toggle-group,data-table,password-strength,seat-picker'
    await page(fw, c, false)
    const usual = await looks()
    await page(fw, c, true)
    assert.ok(usual.length > 100)
    assert.deepEqual(await looks(), usual)
    // A popup opens at the end of the page, outside the component.
    await b.page.click('#phone-input [data-slot="popover-trigger"]')
    await wait(500)
    const pop = await b.page.$eval('[data-part="phone-input-picker"]', (e) => { const s = getComputedStyle(e); return [e.closest('.frame') === null || e.hasAttribute('data-us'), s.borderTopWidth, s.backgroundColor, s.getPropertyValue('--ui-primary') !== ''] })
    assert.deepEqual([pop[0], pop[1], pop[3]], [true, '1px', true])
    assert.notEqual(pop[2], 'rgba(0, 0, 0, 0)')
    // And it follows a page that turns dark by class.
    await page(fw, 'stat-card', true, true)
    assert.equal(await b.page.$eval('[data-slot="stat-card"]', (e) => getComputedStyle(e).colorScheme), 'dark')
  }, 60000)
}

// UI SDK's script puts its own <style> first in the page, so its layer is under any reset. A reset
// between the two (as with Tailwind, or a library's own) must not strip the primitives.
for (const theme of ['', '&scoped']) {
  test(`a reset under the theme changes nothing${theme && ' (scoped)'}`, async () => {
    const url = b.url(`components.html?fw=react&c=button,input,select,textarea,phone-input,password-strength${theme}`)
    const read = async (reset) => {
      await b.page.goto(url)
      await b.page.waitForSelector('body[data-ready]')
      // Primitives written by hand are styled inside an element with data-us.
      await b.page.$$eval('.frame', (l) => l.forEach((e) => { e.dataset.us = '' }))
      if (reset) await b.page.evaluate(() => {
        const s = document.createElement('style')
        s.textContent = '@layer reset { *, ::before, ::after { margin: 0; padding: 0; border: 0 solid; box-sizing: border-box } button, input, select, textarea { font: inherit; color: red; background: transparent } }'
        const first = [...document.head.children].findLast((e) => e.tagName === 'STYLE' && e.textContent.startsWith('@layer ui-sdk'))
        first ? first.after(s) : document.head.prepend(s)
      })
      await wait(500)
      return b.page.$$eval('.frame button[data-slot], .frame input[data-slot], .frame textarea[data-slot]', (l) => l.map((e) => { const s = getComputedStyle(e); return [e.dataset.slot, s.color, s.paddingLeft, s.borderTopWidth].join(' ') }).filter((x) => !x.startsWith('select-form-input')))
    }
    const usual = await read(false)
    assert.ok(usual.length > 8, String(usual.length))
    assert.deepEqual(await read(true), usual)
  })
}

// A reset in no layer beats every layer (Bootstrap, Bulma, Vite's starter CSS): the theme's last rule
// puts our parts back, weighs less than a class, and leaves an element of yours with a class alone.
test('an unlayered reset changes nothing, a class still wins', async () => {
  const read = async (reset, last) => {
    await b.page.goto(b.url('components.html?fw=react&c=rating-summary,stat-card,phone-input,toggle-group,password-strength&scoped'))
    await b.page.waitForSelector('body[data-ready]')
    if (reset) await b.page.evaluate((last) => {
      const s = document.createElement('style')
      s.textContent = 'p, ul, h2, h3 { margin: 0 0 16px } ul { padding-left: 32px } button { border: 3px solid red; padding: 9px 40px; background: #eee; color: red } input { border: 2px solid; font: 20px serif } b { color: red }'
      document.head[last ? 'append' : 'prepend'](s)
    }, last)
    await wait(600)
    return looks()
  }
  const usual = await read(false)
  assert.deepEqual(await read(true, false), usual, 'reset before the theme')
  assert.deepEqual(await read(true, true), usual, 'reset after the theme')
  const own = await b.page.evaluate(() => {
    const s = document.createElement('style')
    s.textContent = '.mine { padding: 1px; background: rgb(1, 2, 3) }'
    document.head.prepend(s)
    const card = document.querySelector('[data-slot="stat-card"]')
    card.classList.add('mine')
    const child = document.createElement('p')
    child.className = 'theirs'
    card.append(child)
    return [getComputedStyle(card).paddingTop, getComputedStyle(card).backgroundColor, getComputedStyle(child).marginBottom]
  })
  assert.deepEqual(own, ['1px', 'rgb(1, 2, 3)', '16px'])
})

test('Escape inside a popup is the popup’s alone', async () => {
  await page('react', 'phone-input', true)
  await b.page.evaluate(() => { window.heard = 0; document.addEventListener('keydown', (e) => { if (e.key === 'Escape') window.heard++ }, true) })
  await b.page.click('#phone-input [data-slot="popover-trigger"]')
  await wait(400)
  await b.page.keyboard.type('sing')
  await b.page.keyboard.press('Escape')
  await wait(500)
  assert.equal(await b.page.$('[data-slot="popover-content"]:popover-open'), null, 'it closes')
  assert.equal(await b.page.evaluate(() => window.heard), 0, 'and nobody else hears it')
  await b.page.keyboard.press('Escape')
  assert.equal(await b.page.evaluate(() => window.heard), 1, 'until it is closed')
})

test('a pinned part keeps its scheme on a page that names the other one', async () => {
  for (const page of ['light', 'dark']) {
    const other = page === 'light' ? 'dark' : 'light'
    await b.page.goto(b.url('components.html?fw=react&c=stat-card'))
    await b.page.waitForSelector('.frame [data-slot="stat-card"]')
    const got = await b.page.evaluate((page, other) => {
      document.documentElement.dataset.theme = page
      const frame = document.querySelector('.frame'), card = frame.querySelector('[data-slot="stat-card"]')
      const before = getComputedStyle(card).colorScheme
      frame.dataset.us = ''
      frame.dataset.usScheme = other
      return [before, getComputedStyle(card).colorScheme]
    }, page, other)
    assert.deepEqual(got, [page, other])
  }
})
