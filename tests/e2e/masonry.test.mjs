// Masonry in all six frameworks: nothing overlaps, tiles travel to a new arrangement, one that grows
// moves only those under it, more load near the end, and the sum itself.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'
import { packMasonry } from '../../packages/core/dist/components/masonry.js'

import.meta.glob([
  '../../packages/core/src/components/masonry.ts',
  '../../registry/masonry/*.spec.mjs',
  '../../packages/theme/src/canvas.css',
  '../../apps/playground/src/animated/items-next.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1200, height: 900 }) })
afterAll(() => b.close())

test('packing: wide tiles, kept columns, level bottoms', () => {
  let seed = 3
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let n = 0; n < 200; n++) {
    const columns = 1 + Math.floor(rand() * 5), gap = Math.floor(rand() * 20)
    const tiles = Array.from({ length: Math.floor(rand() * 24) }, () => ({ height: 40 + Math.floor(rand() * 300), span: rand() < 0.2 ? 2 : 1 }))
    const spans = tiles.map((t) => Math.min(t.span, columns))
    const heights = {}
    for (const pack of ['order', 'level']) {
      const { column, top, height } = packMasonry(tiles, columns, { gap, pack })
      heights[pack] = height
      tiles.forEach((t, i) => {
        assert.ok(column[i] >= 0 && column[i] + spans[i] <= columns)
        assert.ok(top[i] + t.height <= height)
        tiles.forEach((u, j) => {
          if (j <= i || column[i] >= column[j] + spans[j] || column[j] >= column[i] + spans[i]) return
          assert.ok(top[i] + t.height + gap <= top[j] || top[j] + u.height + gap <= top[i], `${pack}: ${i} and ${j} overlap`)
        })
      })
    }
  }
  const tiles = Array.from({ length: 9 }, (_, i) => ({ height: 50 + i * 37 }))
  const before = packMasonry(tiles.slice(0, 6), 3)
  assert.deepEqual(packMasonry(tiles, 3, { keep: before.column }).column.slice(0, 6), before.column)
  assert.equal(packMasonry([], 3).height, 0)
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: masonry`, async () => {
    const { p, visit, count, tapText: press, hover, log, clean } = kit(b, fw)
    const item = S('masonry-item')
    // The buttons sit above the wall, where the playground's own bar can cover them.
    const tapText = async (sel, ...rest) => { await p.$eval(sel, (e) => e.scrollIntoView({ block: 'center' })); await press(sel, ...rest) }
    const boxes = () => p.$$eval(item, (l) => l.map((e) => { const r = e.getBoundingClientRect(), w = e.parentElement.getBoundingClientRect(); return { id: e.dataset.id, x: r.x - w.x, y: r.y - w.y, w: r.width, h: r.height, going: !!e.style.translate } }))
    const tidy = async (gap, what) => {
      const l = await boxes()
      const bottom = await p.$eval(S('masonry'), (e) => e.getBoundingClientRect().height)
      assert.ok(Math.abs(Math.max(...l.map((t) => t.y + t.h)) - bottom) < 1.5, `${what}: the wall is as tall as its tiles`)
      for (const t of l) {
        assert.ok(!t.going, `${what}: ${t.id} has arrived`)
        const above = l.filter((u) => Math.abs(u.x - t.x) < 1 && u.y < t.y).sort((a, z) => z.y - a.y)[0]
        assert.ok(Math.abs(t.y - (above ? above.y + above.h + gap : 0)) < 1.5, `${what}: ${t.id} sits right under the one above`)
      }
      return l
    }

    await visit('masonry', 1200)
    const first = await tidy(14, 'at first')
    assert.ok(new Set(first.map((t) => Math.round(t.x))).size >= 2, 'more than one column')

    // One that grows moves only those under it, at once.
    const grown = first[0]
    await p.$eval(`${item}[data-id="${grown.id}"] ${S('masonry-card')}`, (e) => { e.style.paddingBottom = '80px' })
    await wait(120)
    const after = await tidy(14, 'grown')
    for (const [i, t] of first.entries()) {
      assert.ok(Math.abs(after[i].x - t.x) < 1, `${t.id} keeps its column`)
      const under = Math.abs(t.x - grown.x) < 1 && t.y > grown.y
      assert.ok(Math.abs(after[i].y - t.y - (under ? 80 : 0)) < 1.5, `${t.id} moves only if it is under it`)
    }

    await tapText('#masonry button', 'Notes', 1200)
    assert.equal((await tidy(14, 'filtered')).length, 3)
    // Watched in the page: on a busy machine a look from here comes after they have arrived.
    await p.$eval(S('masonry'), (wall, item) => { window.__went = 0; new MutationObserver((l) => l.forEach((m) => { if (m.target.matches(item) && m.target.style.translate) window.__went++ })).observe(wall, { attributes: true, attributeFilter: ['style'], subtree: true }) }, item)
    await tapText('#masonry button', 'Everything', 1300)
    assert.ok((await p.evaluate(() => window.__went)) > 2, 'they travel')
    assert.equal((await tidy(14, 'all back')).length, 12)
    assert.equal(await count(`${item}[data-enter]`), 0)
    clean('masonry')

    await visit('masonry--endless', 1200)
    const had = await count(item)
    const places = await boxes()
    await hover('#masonry--endless .scene-scroll')
    await p.mouse.wheel({ deltaY: 3000 })
    await wait(900)
    await p.mouse.wheel({ deltaY: 3000 })
    await wait(900)
    assert.ok((await count(item)) > had, `more came (${had}, then ${await count(item)})`)
    assert.match(await log(), /photos, and more coming/)
    const now = await tidy(10, 'with more')
    for (const [i, t] of places.entries()) assert.ok(Math.abs(now[i].x - t.x) < 1 && Math.abs(now[i].y - t.y) < 1.5, 'those already there stay')
    clean('endless')

    await visit('masonry--own', 1200)
    const ends = async () => { const l = await tidy(12, 'own'); const by = {}; for (const t of l) by[Math.round(t.x)] = Math.max(by[Math.round(t.x)] ?? 0, t.y + t.h); const v = Object.values(by); return Math.max(...v) - Math.min(...v) }
    assert.equal(await count(`${item} blockquote`), 8)
    const level = await ends()
    await tapText('#masonry--own button', 'Level or in order', 1200)
    const order = await ends()
    assert.ok(level <= order, `level ends closer (${level} against ${order})`)
    clean('own tiles')
  }, 60000)
}
