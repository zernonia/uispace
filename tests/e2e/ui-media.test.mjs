// Media, chart, sidebar and AI components, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, lastLog, pressText, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/animated-beam.ts',
  '../../packages/core/src/components/audio-player.ts',
  '../../packages/core/src/components/bar-chart.ts',
  '../../packages/core/src/components/chart-kit.ts',
  '../../packages/core/src/components/device-frame.ts',
  '../../packages/core/src/components/donut-chart.ts',
  '../../packages/core/src/components/line-chart.ts',
  '../../packages/core/src/components/prompt-input.ts',
  '../../packages/core/src/components/reasoning.ts',
  '../../packages/core/src/components/sidebar.ts',
  '../../packages/core/src/components/sources.ts',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/controls.css',
  '../../packages/theme/src/data.css',
  '../../packages/theme/src/extras.css',
  '../../packages/theme/src/ui.css',
  '../../registry/_chart-parts.mjs',
  '../../registry/animated-beam/animated-beam.spec.mjs',
  '../../registry/audio-player/audio-player.spec.mjs',
  '../../registry/bar-chart/bar-chart.spec.mjs',
  '../../registry/device-frame/device-frame.spec.mjs',
  '../../registry/donut-chart/donut-chart.spec.mjs',
  '../../registry/line-chart/line-chart.spec.mjs',
  '../../registry/prompt-input/prompt-input.spec.mjs',
  '../../registry/reasoning/reasoning.spec.mjs',
  '../../registry/sidebar/sidebar.spec.mjs',
  '../../registry/sources/sources.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: media, charts, sidebar and AI components (device frame, audio, bar, line, donut, beam, sidebar, prompt, reasoning, sources)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(300)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const hover = async (sel) => { const r = await box(sel); await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2, { steps: 4 }) }

    await visit('device-frame')
    assert.equal(await attr('#device-frame [data-slot=device-frame]', 'data-device'), 'iphone')
    await pressText('#device-frame', 'Browser')
    await wait(150)
    assert.equal(await attr('#device-frame [data-slot=device-frame]', 'data-device'), 'browser')
    assert.equal(await has('#device-frame [data-slot=device-frame-url]'), true, 'the browser shows its address bar')

    await visit('audio-player')
    await wait(300)
    await clickSel('#audio-player [data-slot=audio-player-toggle]')
    await wait(400)
    assert.equal(await lastLog(), 'Playing')
    await clickSel('#audio-player [data-slot=audio-player-toggle]')
    await wait(200)
    assert.equal(await lastLog(), 'Paused')
    await clickSel('#audio-player [data-slot=audio-player-wave]')
    await wait(200)
    const now = Number(await attr('#audio-player [data-slot=audio-player-wave]', 'aria-valuenow'))
    assert.ok(now > 35 && now < 65, `clicking the middle of the waveform seeks there (${now})`)
    await b.page.keyboard.press('End')
    await wait(150)
    assert.equal(await attr('#audio-player [data-slot=audio-player-wave]', 'aria-valuenow'), '100')

    await visit('bar-chart')
    await wait(500)
    assert.equal(await has('#bar-chart [data-slot=bar-chart][data-ready]'), true, 'bars grow in')
    assert.equal(await attr('#bar-chart [data-slot=bar-chart-col]', 'aria-label'), 'Jan: 186')
    const bar = await box('#bar-chart [data-slot=bar-chart-bar]')
    assert.ok(bar.h > 40, `the bar has height (${bar.h})`)

    await visit('line-chart')
    const plot = await box('#line-chart [data-slot=line-chart-plot]')
    await b.page.mouse.move(plot.x + plot.w / 2, plot.y + plot.h / 2, { steps: 5 })
    await wait(150)
    assert.equal(await textOf('#line-chart [data-slot=line-chart-tip] small'), 'Thu', 'the crosshair snaps to the nearest point')

    await visit('donut-chart')
    await wait(800)
    const keys = await b.page.$$('#donut-chart [data-slot=donut-chart-key]')
    const k = await keys[1].boundingBox()
    await b.page.mouse.move(k.x + k.width / 2, k.y + k.height / 2, { steps: 4 })
    await wait(150)
    assert.equal(await textOf('#donut-chart [data-slot=donut-chart-center] b'), '24%')
    assert.equal(await textOf('#donut-chart [data-slot=donut-chart-center] small'), 'Direct')

    await visit('animated-beam')
    await wait(300)
    assert.equal(await count('#animated-beam [data-slot=animated-beam-path]'), 6, 'one path per node')
    assert.ok((await attr('#animated-beam [data-slot=animated-beam-path]', 'd')).startsWith('M'), 'paths are measured')

    await visit('sidebar')
    await clickSel('#sidebar [data-slot=sidebar-link][aria-expanded]')
    await wait(400)
    assert.equal(await attr('#sidebar [data-slot=sidebar-link][aria-expanded]', 'aria-expanded'), 'true', 'the group unfolds')
    await pressText('#sidebar', 'Website')
    await wait(200)
    assert.equal(await lastLog(), 'Opened p-site')
    assert.equal(await textOf('#sidebar [data-slot=sidebar-sublink][aria-current]'), 'Website')
    await clickSel('#sidebar [data-slot=sidebar-toggle]')
    await wait(200)
    assert.equal(await has('#sidebar [data-slot=sidebar][data-collapsed]'), true, 'collapses to icons')

    await visit('prompt-input')
    assert.equal(await b.page.$eval('#prompt-input [data-slot=prompt-input-send]', (e) => e.disabled), true, 'nothing to send yet')
    await clickSel('#prompt-input [data-slot=prompt-input-field]')
    await b.page.keyboard.type('Hello')
    await b.page.keyboard.down('Shift'); await b.page.keyboard.press('Enter'); await b.page.keyboard.up('Shift')
    await b.page.keyboard.type('there')
    await b.page.keyboard.press('Enter')
    await wait(200)
    assert.equal(await lastLog(), 'Sent “Hello\nthere” to opus')
    assert.equal(await b.page.$eval('#prompt-input [data-slot=prompt-input-field]', (e) => e.value), '', 'the field clears')
    await pressText('#prompt-input', 'Toggle streaming')
    await wait(150)
    await clickSel('#prompt-input [data-slot=prompt-input-send]')
    await wait(150)
    assert.equal(await lastLog(), 'Stopped')

    await visit('reasoning')
    assert.equal(await textOf('#reasoning [data-slot=reasoning-label]'), 'Thinking…')
    await wait(1100)
    await pressText('#reasoning', 'Toggle streaming')
    await wait(1100)
    assert.match(await textOf('#reasoning [data-slot=reasoning-label]'), /^Thought for \d+ seconds?$/)
    assert.equal(await has('#reasoning [data-slot=reasoning][data-open]'), false, 'folds away when done')
    await clickSel('#reasoning [data-slot=reasoning-trigger]')
    await wait(100)
    assert.equal(await has('#reasoning [data-slot=reasoning][data-open]'), true)

    await visit('sources')
    assert.match(await textOf('#sources [data-slot=sources-trigger]'), /Used 4 sources$/)
    await clickSel('#sources [data-slot=sources-trigger]')
    await wait(300)
    assert.equal(await has('#sources [data-slot=sources][data-open]'), true)
    assert.equal(await count('#sources [data-slot=sources-link]'), 4)
    assert.deepEqual(b.errors, [])
  })
}
