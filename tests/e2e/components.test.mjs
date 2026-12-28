// Every UI SDK component example, in all six frameworks, under @uispace/theme:
// it mounts, renders its parts, logs no errors, and the interactive ones respond to a real mouse.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'

const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
// The whole gallery mounts here, so any component, spec or adapter change runs it.
import.meta.glob(['../../packages/core/src/**/*.ts', '../../packages/pro/src/**/*.ts', '../../registry/*/*.spec.mjs', '../../registry/templates.mjs', '../../apps/playground/src/components/react/*.tsx', '../../packages/theme/src/*.css'])

let b
beforeAll(async () => { b = await startBrowser() })
afterAll(() => b.close())

let at // the framework whose gallery is open: mounting it is nearly all of this file's time, so its three tests share it
const open = async (fw) => {
  b.errors.length = 0
  if (at === fw) return
  at = undefined
  await b.page.goto(b.url(`components.html?fw=${fw}`))
  // Angular and Web Components mount ~380 cards one by one, 47 of them whole pages with live
  // scenes (90 s for Web Components alone, 230 s on a slow machine): give them time on a busy machine.
  await b.page.waitForSelector('body[data-ready]', { timeout: 480000 }).catch(async () => {
    const left = await b.page.$$eval('.card', (l) => l.filter((c) => !c.querySelector('.frame')?.childElementCount).map((c) => c.id)).catch(() => ['(page not answering)'])
    assert.fail(`${fw}: ${left.length} not mounted after 480 s: ${left.slice(0, 8).join(', ')}`)
  })
  await wait(300)
  at = fw
}

/** Real mouse press on the visible element inside a card whose own text is `text`. */
async function press(card, text) {
  const point = await b.page.evaluate((card, text) => {
    const scope = document.getElementById(card)
    const el = [...scope.querySelectorAll('button, [role=button], [role=tab], [role=switch], a, [data-slot]')]
      .filter((e) => e.checkVisibility() && e.textContent.trim() === text)
      .sort((a, b) => a.contains(b) ? 1 : b.contains(a) ? -1 : 0)[0]
    if (!el) return null
    el.scrollIntoView({ block: 'center' })
    const r = el.getBoundingClientRect()
    return [r.x + r.width / 2, r.y + r.height / 2]
  }, card, text)
  assert.ok(point, `${card}: no visible "${text}"`)
  await b.page.mouse.click(...point)
}

const shown = (slot) => b.page.evaluate((slot) =>
  [...document.querySelectorAll(`[data-slot="${slot}"]`)].some((e) => e.checkVisibility() && !e.hasAttribute('data-ending-style')), slot)
const until = async (fn, ms = 1500) => { const end = Date.now() + ms; while (Date.now() < end) { if (await fn()) return true; await wait(50) } return fn() }

for (const fw of FRAMEWORKS) {
  test(`${fw}: all components mount with their parts and no errors`, async () => {
    await open(fw)
    const r = await b.page.evaluate(() => ({
      ready: Number(document.body.dataset.ready),
      cards: document.querySelectorAll('.card').length,
      failed: [...document.querySelectorAll('[data-error]')].map((e) => e.id),
      bare: [...document.querySelectorAll('.frame')].filter((f) => !f.querySelector('[data-slot]')).map((f) => f.closest('.card').id),
    }))
    assert.equal(r.cards, 538)
    assert.deepEqual(r.failed, [])
    assert.equal(r.ready, r.cards)
    assert.deepEqual(r.bare, [])
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: overlays open and close with a real mouse`, async () => {
    await open(fw)
    for (const [card, label, slot] of [
      ['dialog', 'Share', 'dialog-content'],
      ['alert-dialog', 'Delete Project', 'alert-dialog-content'],
      ['popover', 'Share', 'popover-content'],
      ['menu', 'Edit', 'menu-content'],
      ['drawer', 'Open Drawer', 'drawer-content'],
    ]) {
      await press(card, label)
      assert.ok(await until(() => shown(slot)), `${card} opens`)
      await b.page.keyboard.press('Escape')
      assert.ok(await until(async () => !(await shown(slot))), `${card} closes`)
    }
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: controls respond to a real mouse`, async () => {
    await open(fw)
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.hasAttribute(name), name)

    const [x, y] = await b.page.$eval('#switch [data-slot=switch]', (e) => {
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    })
    await b.page.mouse.click(x, y)
    assert.ok(await until(() => attr('#switch [data-slot=switch]', 'data-checked')), 'switch turns on')

    await press('tabs', 'Replies')
    assert.ok(await until(() => b.page.$eval('#tabs', (c) => [...c.querySelectorAll('[data-slot=tabs-tab]')].find((t) => t.textContent.trim() === 'Replies')?.hasAttribute('data-selected'))), 'tab selects')

    await press('accordion', 'What is your return policy?')
    assert.ok(await until(() => b.page.$eval('#accordion', (c) => c.querySelectorAll('[data-slot=accordion-item][data-open]').length >= 1)), 'accordion opens')

    await press('select', 'Pro')
    assert.ok(await until(() => shown('select-content')), 'select opens')
    // The trigger's own chevron turns while open; an icon that isn't a chevron (the date picker's
    // calendar, a logo inside the trigger's content) never does.
    const turned = (sel) => b.page.$eval(sel, (e) => getComputedStyle(e).rotate)
    assert.ok(await until(async () => (await turned('#select [data-slot=select-trigger] > svg')) === '180deg'), 'select chevron turns')
    await b.page.keyboard.press('Escape')

    const [dx, dy] = await b.page.$eval('#date-picker [data-slot=date-picker-trigger]', (e) => {
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    })
    await b.page.mouse.click(dx, dy)
    assert.ok(await until(() => b.page.$eval('#date-picker [data-slot=date-picker-trigger]', (e) => e.getAttribute('aria-expanded') === 'true')), 'date picker opens')
    await wait(500)
    assert.equal(await turned('#date-picker [data-slot=date-picker-trigger] svg'), 'none', 'calendar icon stays upright')
    await b.page.keyboard.press('Escape')

    await press('toast', 'Create Event')
    assert.ok(await until(() => shown('toast')), 'toast appears')
    assert.deepEqual(b.errors, [])
  })
}
