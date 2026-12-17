// Motion components: magnetic, tilt, text reveal, marquee, pill tabs, spotlight, coverflow, confetti and more, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, lastLog, pressText, sampleCanvas, differs, cssVar, box, keyboardTabs } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/confetti.ts',
  '../../packages/core/src/components/coverflow.ts',
  '../../packages/core/src/components/magnetic.ts',
  '../../packages/core/src/components/marquee.ts',
  '../../packages/core/src/components/pill-tabs.ts',
  '../../packages/core/src/components/spotlight.ts',
  '../../packages/core/src/components/text-reveal.ts',
  '../../packages/core/src/components/tilt-card.ts',
  '../../packages/pro/src/dot-field.ts',
  '../../packages/pro/src/metaballs.ts',
  '../../packages/theme/src/animated.css',
  '../../packages/theme/src/motion.css',
  '../../registry/confetti/confetti.spec.mjs',
  '../../registry/coverflow/coverflow.spec.mjs',
  '../../registry/magnetic/magnetic.spec.mjs',
  '../../registry/marquee/marquee.spec.mjs',
  '../../registry/pill-tabs/pill-tabs.spec.mjs',
  '../../registry/spotlight/spotlight.spec.mjs',
  '../../registry/text-reveal/text-reveal.spec.mjs',
  '../../registry/tilt-card/tilt-card.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: magnetic, tilt, text reveal, marquee, pill tabs, spotlight, coverflow, confetti, metaballs, dot field`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(300)
    }

    await visit('magnetic')
    let r = await box('#magnetic [data-slot=magnetic]')
    await b.page.mouse.move(r.x + r.w + 10, r.y + r.h / 2, { steps: 4 })
    await wait(500)
    assert.ok((await cssVar('#magnetic [data-slot=magnetic]', '--magnetic-x')) > 3, 'leans toward the pointer')
    await b.page.mouse.move(2, 2)
    await wait(900)
    assert.ok(Math.abs(await cssVar('#magnetic [data-slot=magnetic]', '--magnetic-x')) < 0.5, 'springs back')

    await visit('tilt-card')
    r = await box('#tilt-card [data-slot=tilt-card]')
    await b.page.mouse.move(r.x + r.w * 0.15, r.y + r.h * 0.15, { steps: 4 })
    await wait(500)
    assert.ok((await cssVar('#tilt-card [data-slot=tilt-card]', '--tilt-x')) > 3 && (await cssVar('#tilt-card [data-slot=tilt-card]', '--tilt-y')) < -3, 'tilts toward the corner')

    await visit('text-reveal')
    const reveal = () => b.page.$eval('#text-reveal [data-slot=text-reveal]', (e) => ({ label: e.querySelector('[data-slot=sr-only]')?.textContent.trim(), parts: e.querySelectorAll('[data-slot=text-reveal-part]').length, visible: e.hasAttribute('data-visible'), shown: [...e.querySelectorAll('[data-slot=text-reveal-part]')].every((p) => getComputedStyle(p).opacity === '1') }))
    await wait(1200)
    let t = await reveal()
    assert.ok(t.visible && t.shown && t.parts === 7, `revealed (${JSON.stringify(t)})`)
    await pressText('#text-reveal', 'Next line')
    await wait(1400)
    t = await reveal()
    assert.equal(t.label, 'Write it once. Ship it six ways.')
    assert.ok(t.shown && t.parts === 7)

    await visit('marquee')
    const offset = () => b.page.$eval('#marquee [data-slot=marquee-track]', (e) => parseFloat(e.style.translate) || 0)
    const o1 = await offset()
    await wait(400)
    assert.ok(Math.abs((await offset()) - o1) > 10, 'drifts')

    await visit('pill-tabs')
    await pressText('#pill-tabs', 'Settings')
    await wait(900)
    assert.equal(await b.page.$eval('#pill-tabs [data-id=settings]', (e) => e.getAttribute('aria-selected')), 'true')
    assert.equal(await lastLog(), 'Showing Settings')
    const pill = await box('#pill-tabs [data-slot=pill-tabs-pill]')
    const tab = await box('#pill-tabs [data-id=settings]')
    assert.ok(Math.abs(pill.x - tab.x) < 2 && Math.abs(pill.w - tab.w) < 2, 'pill sits under the chosen tab')
    // UI SDK's tabs: one tab stop, and the arrow keys move the selection (and the pill).
    await keyboardTabs('#pill-tabs', 'pill tabs')

    await visit('spotlight')
    r = await box('#spotlight [data-slot=spotlight-card]')
    await b.page.mouse.move(r.x + 30, r.y + 20, { steps: 3 })
    await wait(200)
    assert.ok(await b.page.$eval('#spotlight [data-slot=spotlight]', (e) => e.hasAttribute('data-lit')))
    assert.ok(Math.abs((await cssVar('#spotlight [data-slot=spotlight-card]', '--spot-x')) - 30) < 3, 'light at the pointer')

    await visit('coverflow')
    await drag(b.page, '#coverflow [data-slot=coverflow-stage]', -220, 0, { steps: 10, stepMs: 16 })
    await wait(900)
    const caption = await b.page.$eval('#coverflow [data-slot=coverflow-caption]', (e) => e.textContent)
    assert.notEqual(caption, 'Dawn', 'a drag moves to another cover')
    assert.equal(await lastLog(), `Now showing ${caption}`)
    const centre = await b.page.$eval('#coverflow [data-active]', (e) => e.getAttribute('aria-label'))
    assert.equal(centre, caption)

    await visit('confetti')
    await pressText('#confetti', 'Celebrate')
    await wait(200)
    assert.ok((await sampleCanvas('#confetti canvas')).lit > 3, 'confetti flies')

    await visit('metaballs')
    await wait(600)
    assert.ok((await sampleCanvas('#metaballs canvas')).lit > 50, 'blobs drawn')

    await visit('dot-field')
    await wait(300)
    const d1 = await sampleCanvas('#dot-field canvas')
    assert.ok(d1.lit > 50, 'dots drawn')
    r = await box('#dot-field [data-slot=dot-field]')
    await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2)
    await wait(250)
    assert.ok(differs(d1, await sampleCanvas('#dot-field canvas')) > 30, 'click sends a ripple')
    assert.deepEqual(b.errors, [])
  })
}
