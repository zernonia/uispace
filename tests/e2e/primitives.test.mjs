// uispace's own primitives: components that also come as parts (a Root that holds the
// controller, and parts placed freely inside it), driven with a real mouse and keyboard in all
// six frameworks through each one's "Your own layout" demo.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../scripts/generate.mjs',
  '../../packages/core/src/components/emoji-picker.ts',
  '../../registry/emoji-picker/emoji-picker.spec.mjs',
  '../../packages/theme/src/ui-4.css',
  '../../packages/core/src/components/context-menu.ts',
  '../../registry/context-menu/context-menu.spec.mjs',
  '../../packages/theme/src/ui.css',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`[id="${c}"]`, (e) => e.scrollIntoView({ block: 'center' }))
    await p.mouse.move(2, 2)
    await wait(900)
  }
  const tap = async (sel, i = 0) => {
    const at = await p.$$eval(sel, (l, i) => {
      const e = l[i]
      if (!e) return null
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    }, i)
    assert.ok(at, `nothing matches ${sel} [${i}]`)
    await p.mouse.click(...at)
    await wait(350)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  return { p, visit, tap, count, attr }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: emoji picker as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, count, attr } = kit(fw)
    await visit('emoji-picker--parts')
    const C = '[id="emoji-picker--parts"]'
    const E = `${C} [data-slot=emoji-picker`

    // The layout is the demo's: tabs below the grid, no preview.
    const order = await p.$eval(`${E}]`, (root) => ['search', 'grid', 'tabs'].map((s) => root.querySelector(`[data-slot=emoji-picker-${s}]`)).map((e) => e.getBoundingClientRect().top))
    assert.ok(order[0] < order[1] && order[1] < order[2], `search, grid, then tabs (${order.join(', ')})`)
    assert.equal(await count(`${E}-preview]`), 0, 'the preview is left out')

    // A tab still jumps to its category: the controller finds its parts wherever they are.
    await tap(`${E}-tab]`, 3)
    await wait(700)
    assert.equal(await attr(`${E}-tab]`, 'aria-current', 3), 'true', 'the tapped tab is current')

    // Search, keys and picking work through the root's delegated listeners.
    await tap(`${E}-search]`)
    await p.keyboard.type('cat')
    await wait(300)
    const found = await p.$$eval(`${E}-emoji]`, (l) => l.map((e) => e.getAttribute('aria-label')))
    assert.ok(found.length > 0 && found.every((n) => n.includes('cat')), `search shows only matches (${found.join(', ')})`)
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.equal(await p.$eval(`${E}-emoji][data-active]`, (e) => e === document.activeElement), true, 'focus follows the highlight')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.match(await p.$eval('#log', (e) => e.textContent), /Picked .+ cat/, 'Enter picks, and the root reports it')

    // The Empty part shows its own content inside the grid.
    await tap(`${E}-search]`)
    await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control')
    await p.keyboard.type('zzzz')
    await wait(300)
    const empty = await p.$eval(`${E}-empty]`, (e) => ({ text: e.textContent.trim(), inGrid: !!e.closest('[data-slot=emoji-picker-grid]') }))
    assert.equal(empty.text, 'Nothing matches. Try “cat” or “heart”.')
    assert.ok(empty.inGrid, 'the Empty sits inside the grid')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: context menu as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, count, attr } = kit(fw)
    await visit('context-menu--parts')
    const C = '[id="context-menu--parts"] [data-slot=context-menu'
    // Right-click on the target opens the written-out menu at the pointer.
    const at = await p.$eval(`${C}-target]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.click(...at, { button: 'right' })
    await wait(400)
    assert.equal(await count(`${C}-content]`), 1, 'the menu opens')
    const menu = await p.$eval(`${C}-content]`, (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y] })
    assert.ok(Math.abs(menu[0] - at[0]) < 2 && Math.abs(menu[1] - at[1]) < 2, `at the pointer (${menu} vs ${at})`)
    assert.equal(await count(`${C}-item]`), 4, 'the four written items')
    assert.equal(await count(`${C}-shortcut]`), 3, 'with their shortcuts')
    // Arrows read the items from the page and skip the disabled one.
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowDown')
    await wait(150)
    assert.equal(await p.$eval(`${C}-item][data-highlighted]`, (e) => e.dataset.value), 'delete', 'Share is disabled, so the third step is Delete')
    await p.keyboard.press('ArrowUp')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.equal(await count(`${C}-content]`), 0, 'picking closes it')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Chose duplicate/, 'the root reports the value')
    // The pointer works too, and Escape closes.
    await p.mouse.click(...at, { button: 'right' })
    await wait(400)
    const del = await p.$eval(`${C}-item][data-value=delete]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.move(...del)
    await wait(120)
    assert.equal(await attr(`${C}-item][data-value=delete]`, 'data-highlighted'), '', 'hover highlights')
    await p.keyboard.press('Escape')
    await wait(300)
    assert.equal(await count(`${C}-content]`), 0, 'Escape closes')
    assert.deepEqual(b.errors, [])
  })
}
