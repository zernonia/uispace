// Pro WebGL and Three.js components, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, pressText, sampleCanvas, differs, box, THREE_SHADERS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/scenes/src/aurora.ts',
  '../../packages/pro/src/bar-field.ts',
  '../../packages/pro/src/black-hole.ts',
  '../../packages/pro/src/breathing-sphere.ts',
  '../../packages/scenes/src/bubbles.ts',
  '../../packages/pro/src/caustics.ts',
  '../../packages/pro/src/code-rain.ts',
  '../../packages/pro/src/crystal.ts',
  '../../packages/pro/src/dither-gradient.ts',
  '../../packages/pro/src/dna-helix.ts',
  '../../packages/pro/src/ferrofluid.ts',
  '../../packages/pro/src/pendulum-wave.ts',
  '../../packages/pro/src/gear-train.ts',
  '../../packages/pro/src/lava-lamp.ts',
  '../../packages/pro/src/orrery.ts',
  '../../packages/pro/src/dice-roll.ts',
  '../../packages/pro/src/coin-flip.ts',
  '../../packages/pro/src/card-fan.ts',
  '../../packages/pro/src/keycaps.ts',
  '../../packages/pro/src/arcade-button.ts',
  '../../packages/pro/src/neon-sign.ts',
  '../../packages/pro/src/voxel-text.ts',
  '../../packages/pro/src/origami-crane.ts',
  '../../packages/pro/src/hourglass.ts',
  '../../packages/pro/src/puzzle-cube.ts',
  '../../packages/pro/src/vinyl-player.ts',
  '../../packages/pro/src/retro-tv.ts',
  '../../packages/pro/src/paper-boat.ts',
  '../../packages/pro/src/desk-lamp.ts',
  '../../packages/pro/src/lighthouse.ts',
  '../../packages/pro/src/torii-dusk.ts',
  '../../packages/pro/src/jellyfish.ts',
  '../../packages/scenes/src/voxel-wave.ts',
  '../../packages/scenes/src/sakura.ts',
  '../../packages/pro/src/neon-rings.ts',
  '../../packages/pro/src/isometric-city.ts',
  '../../packages/scenes/src/lanterns.ts',
  '../../packages/pro/src/bird-flock.ts',
  '../../packages/pro/src/sound-sphere.ts',
  '../../packages/pro/src/shatter-sphere.ts',
  '../../packages/scenes/src/constellation.ts',
  '../../packages/pro/src/snow-globe.ts',
  '../../packages/pro/src/tornado.ts',
  '../../packages/pro/src/jelly-cube.ts',
  '../../packages/pro/src/ringed-planet.ts',
  '../../packages/pro/src/gel-button.ts',
  '../../packages/pro/src/cloth-flag.ts',
  '../../packages/pro/src/glass-cubes.ts',
  '../../packages/pro/src/point-wave.ts',
  '../../packages/scenes/src/sand-dunes.ts',
  '../../packages/pro/src/horizon-sun.ts',
  '../../packages/scenes/src/fireflies.ts',
  '../../packages/pro/src/flames.ts',
  '../../packages/scenes/src/flow-lines.ts',
  '../../packages/scenes/src/galaxy.ts',
  '../../packages/pro/src/glass-blob.ts',
  '../../packages/pro/src/globe.ts',
  '../../packages/pro/src/god-rays.ts',
  '../../packages/scenes/src/gradient-mesh.ts',
  '../../packages/pro/src/hex-grid.ts',
  '../../packages/pro/src/hologram-card.ts',
  '../../packages/pro/src/ink-smoke.ts',
  '../../packages/pro/src/iridescent-knot.ts',
  '../../packages/pro/src/julia-fractal.ts',
  '../../packages/pro/src/kaleidoscope.ts',
  '../../packages/pro/src/light-ribbons.ts',
  '../../packages/pro/src/liquid-chrome.ts',
  '../../packages/pro/src/low-poly-planet.ts',
  '../../packages/scenes/src/nebula.ts',
  '../../packages/scenes/src/neon-grid.ts',
  '../../packages/pro/src/ocean.ts',
  '../../packages/pro/src/particle-morph.ts',
  '../../packages/pro/src/particle-text.ts',
  '../../packages/pro/src/plasma-ball.ts',
  '../../packages/pro/src/plasma.ts',
  '../../packages/pro/src/rain-glass.ts',
  '../../packages/scenes/src/ripple-rings.ts',
  '../../packages/scenes/src/silk.ts',
  '../../packages/pro/src/synth-terrain.ts',
  '../../packages/scenes/src/topography.ts',
  '../../packages/pro/src/truchet.ts',
  '../../packages/pro/src/voronoi.ts',
  '../../packages/pro/src/warp-tunnel.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: pro WebGL components render, react to input and animate`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=aurora,particle-text,globe`))
    await b.page.waitForSelector('body[data-ready]')
    await wait(900)

    // Aurora: fills its box, keeps drifting, content sits on top.
    const a1 = await sampleCanvas('#aurora [data-slot=aurora-canvas]')
    assert.equal(a1.lit, 48 * 48, 'aurora fills its box')
    await wait(500)
    assert.ok(differs(a1, await sampleCanvas('#aurora [data-slot=aurora-canvas]')) > 20, 'aurora drifts')
    assert.equal(await b.page.$eval('#aurora [data-slot=aurora-content] h3', (e) => e.textContent), 'Ship motion everywhere')

    // Particle text: draws the word, the pointer scatters it, a new word re-forms.
    const word = await sampleCanvas('#particle-text canvas')
    assert.ok(word.lit > 60, `word drawn (${word.lit})`)
    assert.equal(await b.page.$eval('#particle-text [data-slot=particle-text]', (e) => e.getAttribute('aria-label')), 'uispace')
    const [px, py] = await b.page.$eval('#particle-text canvas', (c) => { const r = c.getBoundingClientRect(); return [r.x + r.width * 0.3, r.y + r.height / 2] })
    await b.page.mouse.move(px - 60, py)
    await b.page.mouse.move(px, py, { steps: 6 })
    await wait(250)
    assert.ok(differs(word, await sampleCanvas('#particle-text canvas')) > 6, 'pointer scatters particles')
    await b.page.mouse.move(5, 5)
    await pressText('#particle-text', 'Next word')
    await wait(1600)
    assert.equal(await b.page.$eval('#particle-text [data-slot=particle-text]', (e) => e.getAttribute('aria-label')), 'motion')
    assert.ok(differs(word, await sampleCanvas('#particle-text canvas')) > 40, 'new word formed')

    // Globe: turns on its own, and a drag spins it further.
    const g1 = await sampleCanvas('#globe canvas')
    assert.ok(g1.lit > 100)
    await drag(b.page, '#globe [data-slot=globe]', 160, 0, { steps: 10, stepMs: 12 })
    await wait(120)
    assert.ok(differs(g1, await sampleCanvas('#globe canvas')) > 30, 'drag spins the globe')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: Three.js shaders render, answer the pointer and keep moving`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    for (const c of THREE_SHADERS) {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await b.page.waitForFunction((c) => Number(document.querySelector(`#${c} canvas`)?.dataset.frames ?? 0) > 3, { timeout: 60000 }, c).catch(async () => {
        // Say which shader stalled, and how far it got.
        const at = await b.page.$eval(`#${c} canvas`, (e) => `frames ${e.dataset.frames ?? 0}, ${e.width}x${e.height}${'unsupported' in e.dataset ? ', no WebGL' : ''}`).catch(() => 'no canvas')
        const lost = await b.page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); return g ? `a new context is ${g.isContextLost() ? 'lost' : 'fine'}` : 'no new context' })
        assert.fail(`${c} stalled: ${at}; ${lost}`)
      })
      const s1 = await sampleCanvas(`#${c} canvas`)
      assert.ok(s1.lit > 150, `${c} draws (${s1.lit})`)
      // Hover, then a real click: every shader answers the pointer and keeps animating.
      const r = await box(`#${c} [data-slot=${c}]`)
      await b.page.mouse.move(r.x + r.w * 0.7, r.y + r.h * 0.35, { steps: 6 })
      await b.page.mouse.down()
      await wait(350)
      await b.page.mouse.up()
      await wait(300)
      const s2 = await sampleCanvas(`#${c} canvas`)
      assert.ok(differs(s1, s2) > 20, `${c} moves (${differs(s1, s2)})`)
    }
    assert.deepEqual(b.errors, [])
  })
}
