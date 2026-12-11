// The canvas components (sketch canvas, pan and zoom, image cropper, grid layout, transform
// box), driven with a real mouse and keyboard in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/sketch-canvas.ts',
  '../../registry/sketch-canvas/sketch-canvas.spec.mjs',
  '../../packages/core/src/components/zoom-pan.ts',
  '../../registry/zoom-pan/zoom-pan.spec.mjs',
  '../../packages/core/src/components/photo-cropper.ts',
  '../../registry/photo-cropper/photo-cropper.spec.mjs',
  '../../packages/core/src/components/grid-layout.ts',
  '../../registry/grid-layout/grid-layout.spec.mjs',
  '../../packages/core/src/components/transform-box.ts',
  '../../registry/transform-box/transform-box.spec.mjs',
  '../../packages/theme/src/canvas.css',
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
  test(`${fw}: canvas components`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, count, attr } = kit(fw)
    const box = (sel, i = 0) => p.$$eval(sel, (l, i) => { l[i].scrollIntoView({ block: 'center' }); const r = l[i].getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 } }, i)
    const drag = async (from, to, steps = 8) => {
      await p.mouse.move(from[0], from[1])
      await p.mouse.down()
      await p.mouse.move(to[0], to[1], { steps })
      await wait(120)
      await p.mouse.up()
      await wait(250)
    }
    const style = (sel, prop) => p.$eval(sel, (e, prop) => e.style.getPropertyValue(prop), prop)

    // Sketch: draw two strokes, erase, undo and redo.
    await visit('sketch-canvas')
    const S = '#sketch-canvas'
    // Start from a blank page (the demo comes with a doodle).
    await tap(`${S} [data-slot=sketch-canvas-button]`, 5)
    assert.equal(await count(`${S} [data-slot=sketch-canvas-stroke]`), 0, 'cleared')
    const sf = await box(`${S} [data-slot=sketch-canvas-surface]`)
    await drag([sf.x + 60, sf.y + 120], [sf.x + 260, sf.y + 200], 12)
    assert.equal(await count(`${S} [data-slot=sketch-canvas-stroke]`), 1, 'a stroke')
    await tap(`${S} [data-slot=sketch-canvas-swatch]`, 2)
    await tap(`${S} [data-slot=sketch-canvas-button]`, 1)
    await drag([sf.x + 60, sf.y + 260], [sf.x + 300, sf.y + 260], 12)
    assert.equal(await count(`${S} [data-slot=sketch-canvas-stroke][data-tool=highlighter]`), 1, 'a highlighter stroke')
    await tap(`${S} [data-slot=sketch-canvas-button]`, 2)
    await drag([sf.x + 160, sf.y + 230], [sf.x + 160, sf.y + 290], 10)
    assert.equal(await count(`${S} [data-slot=sketch-canvas-stroke]`), 1, 'the eraser rubbed one out')
    await p.keyboard.down('Control')
    await p.keyboard.press('z')
    await p.keyboard.up('Control')
    await wait(100)
    assert.equal(await count(`${S} [data-slot=sketch-canvas-stroke]`), 2, 'undo brings it back')
    await tap(`${S} [data-slot=sketch-canvas-button]`, 4)
    await wait(100)
    assert.equal(await count(`${S} [data-slot=sketch-canvas-stroke]`), 1, 'redo rubs it out again')

    // Pan and zoom: zoom in with the button, drag, reset.
    await visit('zoom-pan')
    const Z = '#zoom-pan [data-slot=zoom-pan]'
    const s0 = await style(`${Z} [data-slot=zoom-pan-content]`, '--scale')
    await tap(`${Z} [data-slot=zoom-pan-button]`, 1)
    await wait(650)
    assert.ok(Number(await style(`${Z} [data-slot=zoom-pan-content]`, '--scale')) > Number(s0), 'zoomed in')
    assert.match(await p.$eval(`${Z} [data-slot=zoom-pan-percent]`, (e) => e.textContent), /150%/)
    const x0 = await style(`${Z} [data-slot=zoom-pan-content]`, '--x')
    const zb = await box(Z)
    await drag([zb.cx, zb.cy], [zb.cx - 120, zb.cy - 40])
    await wait(700)
    assert.notEqual(await style(`${Z} [data-slot=zoom-pan-content]`, '--x'), x0, 'dragged')
    await tap(`${Z} [data-slot=zoom-pan-button]`, 2)
    await wait(700)
    assert.match(await p.$eval(`${Z} [data-slot=zoom-pan-percent]`, (e) => e.textContent), /100%/, 'reset')

    // Image cropper: pick an aspect, zoom, drag, rotate.
    await visit('photo-cropper')
    const I = '#photo-cropper'
    await p.waitForSelector(`${I} [data-slot=photo-cropper][data-ready]`, { timeout: 15000 })
    await tap(`${I} [data-slot=photo-cropper-aspect]`, 0)
    await wait(400)
    const fw0 = await style(`${I} [data-slot=photo-cropper-stage]`, '--fw')
    assert.equal(fw0, await style(`${I} [data-slot=photo-cropper-stage]`, '--fh'), 'a square frame')
    await p.focus(`${I} [data-slot=photo-cropper-stage]`)
    await p.keyboard.press('+')
    await wait(500)
    assert.ok(Number(await style(`${I} [data-slot=photo-cropper-image]`, '--zoom')) > 1, 'zoomed')
    const ib = await box(`${I} [data-slot=photo-cropper-stage]`)
    await drag([ib.cx, ib.cy], [ib.cx + 60, ib.cy + 30])
    assert.notEqual(await style(`${I} [data-slot=photo-cropper-image]`, '--x'), '0px', 'moved')
    await tap(`${I} [data-slot=photo-cropper-button]`, 1)
    assert.equal(await style(`${I} [data-slot=photo-cropper-image]`, '--rotate'), '90deg', 'turned')

    // Grid layout: move a tile onto its neighbour, which moves down out of the way.
    await visit('grid-layout')
    const G = '#grid-layout'
    const tileY = (id) => style(`${G} [data-slot=grid-layout-item][data-id=${id}]`, '--y')
    const tileX = (id) => style(`${G} [data-slot=grid-layout-item][data-id=${id}]`, '--x')
    const h = await box(`${G} [data-slot=grid-layout-item][data-id=revenue] [data-slot=grid-layout-handle]`)
    const u = await box(`${G} [data-slot=grid-layout-item][data-id=users]`)
    await drag([h.cx, h.cy], [h.cx + (u.x - h.x) + 10, h.cy], 12)
    await wait(300)
    assert.equal(await tileX('revenue'), '2', 'the tile moved across')
    assert.notEqual(await tileY('users'), '0', 'the one in the way moved down')
    const r = await box(`${G} [data-slot=grid-layout-item][data-id=users] [data-slot=grid-layout-resize]`)
    const w0 = await style(`${G} [data-slot=grid-layout-item][data-id=users]`, '--w')
    await drag([r.cx, r.cy], [r.cx + 80, r.cy], 10)
    assert.notEqual(await style(`${G} [data-slot=grid-layout-item][data-id=users]`, '--w'), w0, 'resized')
    assert.equal(await tileY('pinned'), '3', 'static stays put')

    // Transform box: select, move with snapping, resize, rotate, delete.
    await visit('transform-box')
    const T = '#transform-box'
    const tb = await box(`${T} [data-slot=transform-box-item][data-id=tag]`)
    await drag([tb.cx, tb.cy], [tb.cx + 30, tb.cy + 40])
    assert.equal(await attr(`${T} [data-slot=transform-box-item][data-id=tag]`, 'aria-pressed'), 'true', 'selected')
    assert.equal(await count(`${T} [data-slot=transform-box-frame]`), 1, 'with handles')
    const w1 = await style(`${T} [data-slot=transform-box-item][data-id=tag]`, '--w')
    const se = await box(`${T} [data-slot=transform-box-handle][data-handle=se]`)
    await drag([se.cx, se.cy], [se.cx + 50, se.cy + 20])
    assert.notEqual(await style(`${T} [data-slot=transform-box-item][data-id=tag]`, '--w'), w1, 'resized')
    const rot = await box(`${T} [data-slot=transform-box-rotate]`)
    await drag([rot.cx, rot.cy], [rot.cx + 80, rot.cy + 50])
    assert.notEqual(await style(`${T} [data-slot=transform-box-item][data-id=tag]`, '--rotate'), '0deg', 'rotated')
    await p.keyboard.press('Delete')
    await wait(150)
    assert.equal(await count(`${T} [data-slot=transform-box-item][data-id=tag]`), 0, 'deleted')

    assert.deepEqual(b.errors, [])
  })
}
