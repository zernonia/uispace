// Charts: area, column, radar, radial bar, gauge, pie, scatter, heatmap, funnel, bar list, sparkline, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, pressText, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/area-chart.ts',
  '../../packages/core/src/components/bar-list.ts',
  '../../packages/core/src/components/chart-kit.ts',
  '../../packages/core/src/components/column-chart.ts',
  '../../packages/core/src/components/funnel-chart.ts',
  '../../packages/core/src/components/gauge-chart.ts',
  '../../packages/core/src/components/heatmap-chart.ts',
  '../../packages/core/src/components/pie-chart.ts',
  '../../packages/core/src/components/radar-chart.ts',
  '../../packages/core/src/components/radial-bar-chart.ts',
  '../../packages/core/src/components/scatter-chart.ts',
  '../../packages/core/src/components/sparkline.ts',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/data.css',
  '../../registry/_chart-parts.mjs',
  '../../registry/area-chart/area-chart.spec.mjs',
  '../../registry/bar-list/bar-list.spec.mjs',
  '../../registry/column-chart/column-chart.spec.mjs',
  '../../registry/funnel-chart/funnel-chart.spec.mjs',
  '../../registry/gauge-chart/gauge-chart.spec.mjs',
  '../../registry/heatmap-chart/heatmap-chart.spec.mjs',
  '../../registry/pie-chart/pie-chart.spec.mjs',
  '../../registry/radar-chart/radar-chart.spec.mjs',
  '../../registry/radial-bar-chart/radial-bar-chart.spec.mjs',
  '../../registry/scatter-chart/scatter-chart.spec.mjs',
  '../../registry/sparkline/sparkline.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: charts (area, column, radar, radial bar, gauge, pie, scatter, heatmap, funnel, bar list, sparkline)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
      await p.mouse.move(2, 2)
      await wait(1400)
    }
    const count = async (sel) => (await p.$$(sel)).length
    const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)
    const at = async (sel, fx = 0.5, fy = 0.5) => { const r = await box(sel); await p.mouse.move(r.x + r.w * fx, r.y + r.h * fy); await wait(250) }
    const clickAt = async (sel, fx = 0.5, fy = 0.5) => { const r = await box(sel); await p.mouse.click(r.x + r.w * fx, r.y + r.h * fy); await wait(250) }

    await visit('area-chart')
    const line = () => attr('#area-chart [data-slot=area-chart-line]', 'd')
    assert.match(await line(), /^M0\.00,\d/, 'the areas are drawn')
    await at('#area-chart [data-slot=area-chart-plot]', 0.5, 0.5)
    assert.equal(await count('#area-chart [data-slot=area-chart-tip-row]'), 3, 'the crosshair lists every series')
    const label = await textOf('#area-chart [data-slot=area-chart-tip] small')
    await clickAt('#area-chart [data-slot=area-chart-plot]', 0.5, 0.5)
    await p.keyboard.press('ArrowRight')
    await wait(200)
    assert.notEqual(await textOf('#area-chart [data-slot=area-chart-tip] small'), label, 'arrow keys move the crosshair')
    await p.mouse.move(2, 2)
    await pressText('#area-chart', 'Paid')
    await wait(900)
    assert.equal(await attr('#area-chart [data-slot=area-chart-legend-item]:nth-child(2)', 'aria-pressed'), 'false')
    assert.equal(await count('#area-chart [data-slot=area-chart-series][data-off]'), 1)
    const before = await line()
    await pressText('#area-chart', 'New data')
    await wait(1000)
    assert.notEqual(await line(), before, 'new data morphs in')

    await visit('column-chart')
    const h = await p.$eval('#column-chart [data-slot=column-chart-bar]', (e) => e.getBoundingClientRect().height)
    assert.ok(h > 10, `columns grow in (${h})`)
    await at('#column-chart [data-slot=column-chart-group]:nth-child(2)')
    assert.equal(await textOf('#column-chart [data-slot=column-chart-tip] small'), 'Q2')
    assert.equal(await count('#column-chart [data-slot=column-chart-tip-row]'), 3)
    await p.mouse.move(2, 2)
    await pressText('#column-chart', 'Stack or group')
    await wait(300)
    assert.equal(await count('#column-chart [data-slot=column-chart][data-stacked]'), 1)
    await pressText('#column-chart', 'Services')
    await wait(300)
    assert.equal(await count('#column-chart [data-slot=column-chart-bar][data-off]'), 5, 'hiding a series empties its columns')

    await visit('radar-chart')
    assert.equal(await count('#radar-chart [data-slot=radar-chart-shape]'), 2)
    await at('#radar-chart [data-slot=radar-chart-plot]', 0.5, 0.08)
    assert.equal(await textOf('#radar-chart [data-slot=radar-chart-tip] small'), 'Speed', 'the axis under the pointer')
    await p.mouse.move(2, 2)
    await pressText('#radar-chart', 'Industry')
    await wait(200)
    assert.equal(await count('#radar-chart [data-slot=radar-chart-shape][data-off]'), 1)

    await visit('radial-bar-chart')
    assert.equal(await textOf('#radial-bar-chart [data-slot=radial-bar-chart-center] b'), '71%')
    await at('#radial-bar-chart [data-slot=radial-bar-chart-entry]')
    assert.equal(await textOf('#radial-bar-chart [data-slot=radial-bar-chart-center] b'), '82%', 'pointing at an entry shows its share')
    assert.equal(await count('#radial-bar-chart [data-slot=radial-bar-chart-ring][data-dim]'), 3)

    await visit('gauge-chart')
    assert.equal(await attr('#gauge-chart [role=meter]', 'aria-valuenow'), '72')
    await wait(800)
    assert.equal(await textOf('#gauge-chart [data-slot=gauge-chart-readout] b'), '72', 'the number counts to the value')
    await pressText('#gauge-chart', 'New value')
    await wait(200)
    assert.notEqual(await attr('#gauge-chart [role=meter]', 'aria-valuenow'), '72')

    await visit('pie-chart')
    assert.equal(await count('#pie-chart [data-slot=pie-chart-slice]'), 5)
    await at('#pie-chart [data-slot=pie-chart-entry]', 0.5, 0.5)
    await at('#pie-chart li:nth-child(2) [data-slot=pie-chart-entry]')
    assert.equal(await textOf('#pie-chart [data-slot=pie-chart-tip] b'), '25%', 'the slice comes out with its share')
    assert.equal(await count('#pie-chart [data-slot=pie-chart-slice][data-active]'), 1)

    await visit('scatter-chart')
    await wait(400)
    assert.equal(await count('#scatter-chart [data-slot=scatter-chart-dot][data-on]'), 28, 'every point pops in')
    await pressText('#scatter-chart', 'Lost')
    await wait(200)
    assert.ok((await count('#scatter-chart [data-slot=scatter-chart-dot][data-on]')) < 28, 'hiding a series fades its points')
    await clickAt('#scatter-chart [data-slot=scatter-chart-plot]', 0.01, 0.99)
    await p.keyboard.press('Home')
    await wait(150)
    assert.match(await textOf('#scatter-chart [data-slot=scatter-chart-tip]'), /Days to close/, 'the keyboard reads the points')

    await visit('heatmap-chart')
    assert.equal(await count('#heatmap-chart [data-slot=heatmap-chart-cell]'), 183, 'half a year, from the Sunday before the first day')
    assert.equal(await count('#heatmap-chart [data-slot=heatmap-chart][data-shown]'), 1)
    await clickAt('#heatmap-chart [data-slot=heatmap-chart-cell]:nth-child(10)')
    const day = await textOf('#heatmap-chart [data-slot=heatmap-chart-tip] small')
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.notEqual(await textOf('#heatmap-chart [data-slot=heatmap-chart-tip] small'), day, 'arrow keys move a week')

    await visit('funnel-chart')
    assert.equal(await count('#funnel-chart [data-slot=funnel-chart-stage]'), 5)
    assert.match(await textOf('#funnel-chart [data-slot=funnel-chart-stage]:nth-child(2) [data-slot=funnel-chart-step]'), /36\.8%\s*continue/)
    const w = await p.$eval('#funnel-chart [data-slot=funnel-chart-stage]:nth-child(2) [data-slot=funnel-chart-bar]', (e) => e.getBoundingClientRect().width / e.parentElement.getBoundingClientRect().width)
    assert.ok(w > 0.3 && w < 0.42, `bars are as wide as their share (${w})`)

    await visit('bar-list')
    assert.equal(await count('#bar-list [data-slot=bar-list-row]'), 5)
    await pressText('#bar-list', 'Show all 8')
    await wait(200)
    assert.equal(await count('#bar-list [data-slot=bar-list-row]'), 8)

    await visit('sparkline')
    assert.equal(await attr('#sparkline [data-slot=sparkline]', 'aria-label'), 'Signups this week: up from 12 to 28')
    assert.equal(await attr('#sparkline [data-slot=sparkline]', 'data-tone'), 'up')

    assert.deepEqual(b.errors, [])
  })
}
