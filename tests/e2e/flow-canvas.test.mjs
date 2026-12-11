// The flow canvas (a React Flow-like node editor), driven with a real mouse and keyboard in all
// six frameworks: pan, zoom, drag, box select, connect, delete, controls and minimap.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/flow-canvas.ts',
  '../../registry/flow-canvas/flow-canvas.spec.mjs',
  '../../packages/theme/src/flow.css',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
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
  const tapText = async (scope, text) => {
    const i = await p.$$eval(`${scope} button`, (l, t) => l.findIndex((e) => e.textContent.includes(t)), text)
    assert.ok(i >= 0, `no button "${text}" in ${scope}`)
    await tap(`${scope} button`, i)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  const textOf = (sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim())
  return { p, visit, tap, tapText, count, attr, textOf }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: flow canvas`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, count, attr } = kit(fw)
    const C = '#flow-canvas [data-slot=flow-canvas]'
    await visit('flow-canvas')
    await p.$eval(C, (e) => e.scrollIntoView({ block: 'center' }))
    await wait(600)
    const center = (sel, i = 0) => p.$$eval(sel, (l, i) => { const r = l[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, i)
    const drag = async (from, to, opts = {}) => {
      if (opts.shift) await p.keyboard.down('Shift')
      await p.mouse.move(...from)
      await p.mouse.down()
      await p.mouse.move(...to, { steps: 8 })
      await wait(120)
      await p.mouse.up()
      if (opts.shift) await p.keyboard.up('Shift')
      await wait(250)
    }
    const vp = () => p.$eval(`${C} [data-slot=flow-canvas-viewport]`, (e) => [e.style.getPropertyValue('--vx'), e.style.getPropertyValue('--vy'), e.style.getPropertyValue('--vz')].join(' '))
    const nodePos = (id) => p.$eval(`${C} [data-slot=flow-canvas-node][data-id=${id}]`, (e) => e.style.getPropertyValue('--nx') + ',' + e.style.getPropertyValue('--ny'))

    assert.equal(await count(`${C} [data-slot=flow-canvas-node]`), 6, 'six nodes')
    assert.equal(await count(`${C} [data-slot=flow-canvas-edge]`), 6, 'six edges')
    assert.ok(await count(`${C} [data-slot=flow-canvas-edge-label]`) === 2, 'two edge labels')

    // Drag a node: it moves, and is selected.
    const before = await nodePos('enrich')
    const n = await center(`${C} [data-slot=flow-canvas-node][data-id=enrich]`)
    await drag(n, [n[0] + 40, n[1] - 30])
    assert.notEqual(await nodePos('enrich'), before, 'the node moved')
    assert.equal(await attr(`${C} [data-slot=flow-canvas-node][data-id=enrich]`, 'aria-pressed'), 'true', 'and is selected')

    // Pan the pane.
    const v0 = await vp()
    const r = await p.$eval(C, (e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height] })
    await drag([r[0] + 30, r[1] + 30], [r[0] + 110, r[1] + 70])
    assert.notEqual(await vp(), v0, 'the pane pans')
    assert.equal(await count(`${C} [data-slot=flow-canvas-node][data-selected]`), 1, 'panning keeps the selection')
    await p.mouse.click(r[0] + 30, r[1] + 30)
    await wait(150)
    assert.equal(await count(`${C} [data-slot=flow-canvas-node][data-selected]`), 0, 'a click on the pane clears it')

    // Zoom with the controls, then fit the view.
    const z0 = await vp()
    await tap(`${C} [data-slot=flow-canvas-control]`, 0)
    await wait(750)
    assert.notEqual(await vp(), z0, 'zoomed in')
    await tap(`${C} [data-slot=flow-canvas-control]`, 2)
    await wait(750)

    // Connect: Score lead's source to Notify sales' target.
    const from = await center(`${C} [data-slot=flow-canvas-node][data-id=score] [data-kind=source]`)
    const to = await center(`${C} [data-slot=flow-canvas-node][data-id=sales] [data-kind=target]`)
    await p.mouse.move(...from)
    await p.mouse.down()
    await p.mouse.move((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, { steps: 5 })
    assert.equal(await count(`${C} [data-slot=flow-canvas-connection]`), 1, 'a connection line follows the pointer')
    await p.mouse.move(to[0] + 6, to[1] + 4, { steps: 5 })
    await wait(100)
    assert.equal(await count(`${C} [data-slot=flow-canvas-connection][data-valid]`), 1, 'it snaps to the handle')
    await p.mouse.up()
    await wait(300)
    assert.equal(await count(`${C} [data-slot=flow-canvas-edge]`), 7, 'a new edge')
    assert.equal(await count(`${C} [data-slot=flow-canvas-edge][data-id=e-score-sales]`), 1)

    // Box select with Shift, then delete: the nodes and their edges go.
    const rect = (id) => p.$eval(`${C} [data-slot=flow-canvas-node][data-id=${id}]`, (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom] })
    const a = await rect('sales')
    const c = await rect('nurture')
    await drag([Math.min(a[0], c[0]) - 6, a[1] - 6], [Math.max(a[2], c[2]) + 6, c[3] + 6], { shift: true })
    assert.equal(await count(`${C} [data-slot=flow-canvas-node][data-selected]`), 2, 'box selected two nodes')
    await p.keyboard.press('Backspace')
    await wait(200)
    assert.equal(await count(`${C} [data-slot=flow-canvas-node]`), 4, 'two nodes deleted')
    assert.equal(await count(`${C} [data-slot=flow-canvas-edge]`), 4, 'with their three edges')

    // Lock: no more dragging.
    await tap(`${C} [data-slot=flow-canvas-control]`, 3)
    assert.equal(await attr(`${C} [data-slot=flow-canvas-control]`, 'aria-pressed', 3), 'true')
    const locked = await nodePos('trigger')
    const t = await center(`${C} [data-slot=flow-canvas-node][data-id=trigger]`)
    await drag(t, [t[0] + 50, t[1] + 50])
    assert.equal(await nodePos('trigger'), locked, 'locked nodes stay')
    await tap(`${C} [data-slot=flow-canvas-control]`, 3)

    // The minimap pans the view.
    const m0 = await vp()
    const m = await center(`${C} [data-slot=flow-canvas-minimap]`)
    await p.mouse.click(m[0] - 60, m[1] - 40)
    await wait(800)
    assert.notEqual(await vp(), m0, 'the minimap moves the view')

    assert.deepEqual(b.errors, [])
  })
}
