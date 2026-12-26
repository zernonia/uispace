// @uispace/theme/scoped, for a project with another UI library: uispace components look the same,
// and parts of the other library with the same data-slot names are left alone.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { FRAMEWORKS } from './shared.mjs'

import.meta.glob(['../../scripts/scope-theme.mjs', '../../scripts/generate.mjs', '../../packages/theme/src/{tokens,controls,focus,index}.css'])

let b
beforeAll(async () => { b = await startBrowser(); await b.page.setViewport({ width: 1280, height: 900 }) })
afterAll(() => b.close())

const FOREIGN = ['button', 'badge', 'input', 'item', 'card', 'checkbox', 'table', 'kbd', 'alert', 'field', 'empty', 'status']
const LOOK = ['color', 'backgroundColor', 'borderTopWidth', 'borderTopLeftRadius', 'paddingTop', 'paddingLeft', 'fontSize', 'fontWeight', 'boxShadow', 'cursor']
const page = async (fw, c, scoped, dark = false) => {
  await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}${scoped ? '&scoped' : ''}`))
  await b.page.waitForSelector('body[data-ready]')
  await b.page.addStyleTag({ content: 'body,.demo,.frame,.frame :not([data-us], [data-us] *){font:14px/1.5 Arial!important;color:#345!important}' })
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
  // The usual theme does dress them: the check above can fail.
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
