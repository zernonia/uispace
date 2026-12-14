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
