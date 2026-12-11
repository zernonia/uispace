// The second set of charts (treemap, sunburst, composed, waterfall, candlestick, box plot,
// pyramid, range area), driven with a real mouse and keyboard in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/treemap-chart.ts',
  '../../registry/treemap-chart/treemap-chart.spec.mjs',
  '../../packages/core/src/components/sunburst-chart.ts',
  '../../registry/sunburst-chart/sunburst-chart.spec.mjs',
  '../../packages/core/src/components/composed-chart.ts',
  '../../registry/composed-chart/composed-chart.spec.mjs',
  '../../packages/core/src/components/waterfall-chart.ts',
  '../../registry/waterfall-chart/waterfall-chart.spec.mjs',
  '../../packages/core/src/components/candlestick-chart.ts',
  '../../registry/candlestick-chart/candlestick-chart.spec.mjs',
  '../../packages/core/src/components/box-plot-chart.ts',
  '../../registry/box-plot-chart/box-plot-chart.spec.mjs',
  '../../packages/core/src/components/pyramid-chart.ts',
  '../../registry/pyramid-chart/pyramid-chart.spec.mjs',
  '../../packages/core/src/components/range-area-chart.ts',
  '../../registry/range-area-chart/range-area-chart.spec.mjs',
  '../../packages/core/src/components/brush-area-chart.ts',
  '../../registry/brush-area-chart/brush-area-chart.spec.mjs',
  '../../packages/core/src/components/chart-kit.ts',
  '../../packages/core/src/components/chart-scale.ts',
  '../../packages/theme/src/charts-2.css',
])

const CHARTS = ['treemap-chart', 'sunburst-chart', 'composed-chart', 'waterfall-chart', 'candlestick-chart', 'box-plot-chart', 'pyramid-chart', 'range-area-chart', 'brush-area-chart']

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
  test(`${fw}: charts, set two`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)
    const point = async (sel, fx, fy) => {
      const r = await p.$eval(sel, (e) => { e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height] })
      await p.mouse.move(r[0] + r[2] * fx, r[1] + r[3] * fy, { steps: 4 })
      await wait(300)
    }

    for (const c of CHARTS) {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      assert.ok(await count(`#${c} [data-slot^="${c}-"]`) > 5, `${c} renders its parts`)
    }

    // Treemap: a tile opens into its children, the breadcrumb leads back.
    await visit('treemap-chart')
    const tiles = await count('#treemap-chart [data-slot=treemap-chart-tile]')
    await tapText('#treemap-chart [data-slot=treemap-chart-plot]', 'Components')
    await wait(700)
    assert.match(await textOf('#treemap-chart [data-slot=treemap-chart-crumbs]'), /Components/, 'opened')
    assert.equal(await count('#treemap-chart [data-slot=treemap-chart-tile]'), 5, 'its five children')
    await tap('#treemap-chart [data-slot=treemap-chart-crumb]', 0)
    await wait(500)
    assert.equal(await count('#treemap-chart [data-slot=treemap-chart-tile]'), tiles, 'back at the top')
    await point('#treemap-chart [data-slot=treemap-chart-plot]', 0.1, 0.5)
    assert.equal(await count('#treemap-chart [data-slot=treemap-chart-tip]'), 1, 'a tooltip on hover')

    // Sunburst: the legend lights and opens a part; the middle goes back out.
    await visit('sunburst-chart')
    await tap('#sunburst-chart [data-slot=sunburst-chart-entry]', 0)
    await wait(900)
    assert.match(await textOf('#sunburst-chart [data-slot=sunburst-chart-crumbs]'), /Engineering/)
    assert.match(await textOf('#sunburst-chart [data-slot=sunburst-chart-legend]'), /Salaries/)
    await tap('#sunburst-chart [data-slot=sunburst-chart-center]')
    await wait(900)
    assert.match(await textOf('#sunburst-chart [data-slot=sunburst-chart-legend]'), /Marketing/, 'back out')

    // Composed: hiding a series, and the tooltip.
    await visit('composed-chart')
    await tapText('#composed-chart [data-slot=composed-chart-legend]', 'Costs')
    assert.equal(await attr('#composed-chart [data-slot=composed-chart-legend-item]', 'aria-pressed', 1), 'false')
    await point('#composed-chart [data-slot=composed-chart-plot]', 0.3, 0.5)
    const tip = await textOf('#composed-chart [data-slot=composed-chart-tip]')
    assert.match(tip, /Revenue/)
    assert.doesNotMatch(tip, /Costs/, 'a hidden series leaves the tooltip')

    await visit('waterfall-chart')
    await point('#waterfall-chart [data-slot=waterfall-chart-plot]', 0.95, 0.5)
    assert.match(await textOf('#waterfall-chart [data-slot=waterfall-chart-tip]'), /Profit.*Total.*Running total \$92/)

    await visit('candlestick-chart')
    await p.focus('#candlestick-chart [data-slot=candlestick-chart-plot]')
    await p.keyboard.press('End')
    await wait(200)
    assert.match(await textOf('#candlestick-chart [data-slot=candlestick-chart-tip]'), /Open.*High.*Low.*Close/)
    assert.equal(await count('#candlestick-chart [data-slot=candlestick-chart-price]'), 1, 'the close is tagged on the axis')

    await visit('box-plot-chart')
    await point('#box-plot-chart [data-slot=box-plot-chart-plot]', 0.3, 0.5)
    assert.match(await textOf('#box-plot-chart [data-slot=box-plot-chart-tip]'), /Search.*Median.*outlier/)

    await visit('pyramid-chart')
    await tap('#pyramid-chart [data-slot=pyramid-chart-side]', 0)
    assert.equal(await attr('#pyramid-chart [data-slot=pyramid-chart-side]', 'aria-pressed', 0), 'false', 'a side hides')
    await tap('#pyramid-chart [data-slot=pyramid-chart-side]', 1)
    assert.equal(await attr('#pyramid-chart [data-slot=pyramid-chart-side]', 'aria-pressed', 1), 'true', 'the last side stays')
    await point('#pyramid-chart [data-slot=pyramid-chart-plot]', 0.7, 0.05)
    assert.match(await textOf('#pyramid-chart [data-slot=pyramid-chart-tip]'), /80\+/)

    await visit('range-area-chart')
    await p.focus('#range-area-chart [data-slot=range-area-chart-plot]')
    await p.keyboard.press('Home')
    await wait(200)
    assert.match(await textOf('#range-area-chart [data-slot=range-area-chart-tip]'), /Jan.*–.*Average/)

    // Brush: pan the window, resize it by an edge, draw a new one, then show everything.
    await visit('brush-area-chart')
    const range = () => textOf('#brush-area-chart [data-slot=brush-area-chart-range] span')
    const box = (sel) => p.$eval(sel, (e) => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.x, r.width] })
    const dragBy = async (sel, dx) => {
      const [x, y] = await box(sel)
      await p.mouse.move(x, y)
      await p.mouse.down()
      await p.mouse.move(x + dx, y, { steps: 6 })
      await wait(200)
      await p.mouse.up()
      await wait(300)
    }
    const start = await range()
    await dragBy('#brush-area-chart [data-slot=brush-area-chart-window]', -120)
    const panned = await range()
    assert.notEqual(panned, start, 'the window pans')
    await dragBy('#brush-area-chart [data-slot=brush-area-chart-handle][data-edge=end]', -80)
    const resized = await range()
    assert.equal(resized.split(' – ')[0], panned.split(' – ')[0], 'the start stays when the end moves')
    assert.notEqual(resized, panned, 'the end moves')
    await p.focus('#brush-area-chart [data-slot=brush-area-chart-window]')
    await p.keyboard.press('End')
    await wait(200)
    assert.match(await range(), /Dec 2033$/, 'End moves the window to the end')
    const [, ny, nx] = await box('#brush-area-chart [data-slot=brush-area-chart-navigator]')
    await p.mouse.move(nx + 10, ny)
    await p.mouse.down()
    await p.mouse.move(nx + 90, ny, { steps: 6 })
    await wait(200)
    await p.mouse.up()
    await wait(300)
    const drawn = await range()
    assert.match(drawn, /^\w+ 20(08|09|10)/, `a new window drawn at the start: ${drawn}`)
    await tap('#brush-area-chart [data-slot=brush-area-chart-reset]')
    await wait(900)
    assert.equal(await range(), 'Jan 2008 – Dec 2033', 'everything again')

    assert.deepEqual(b.errors, [])
  })
}
