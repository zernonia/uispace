// Templates: each carries its brand, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, TEMPLATES } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/app-screen.ts',
  '../../packages/core/src/blocks/reveal.ts',
  '../../packages/theme/src/blocks-2.css',
  '../../packages/theme/src/blocks-3.css',
  '../../packages/theme/src/blocks.css',
  '../../packages/theme/src/dashboard.css',
  '../../packages/theme/src/templates.css',
  '../../registry/_app-window.mjs',
  '../../registry/template-content/ai-agent.ts',
  '../../registry/template-content/analytics-dashboard.ts',
  '../../registry/template-content/api-platform.ts',
  '../../registry/template-content/architecture.ts',
  '../../registry/template-content/audio-hardware.ts',
  '../../registry/template-content/auth-pages.ts',
  '../../registry/template-content/biotech.ts',
  '../../registry/template-content/blog-and-changelog.ts',
  '../../registry/template-content/candle-shop.ts',
  '../../registry/template-content/city-rentals.ts',
  '../../registry/template-content/coastal-hotel.ts',
  '../../registry/template-content/cocktail-bar.ts',
  '../../registry/template-content/coding-school.ts',
  '../../registry/template-content/coffee-roaster.ts',
  '../../registry/template-content/company.ts',
  '../../registry/template-content/conference.ts',
  '../../registry/template-content/creative-agency.ts',
  '../../registry/template-content/design-tool.ts',
  '../../registry/template-content/developer-tool.ts',
  '../../registry/template-content/ev-charging.ts',
  '../../registry/template-content/fintech.ts',
  '../../registry/template-content/fitness-app.ts',
  '../../registry/template-content/game-engine.ts',
  '../../registry/template-content/game-studio.ts',
  '../../registry/template-content/japan-travel.ts',
  '../../registry/template-content/keyboard-shop.ts',
  '../../registry/template-content/kids-learning.ts',
  '../../registry/template-content/logistics.ts',
  '../../registry/template-content/meditation.ts',
  '../../registry/template-content/music-app.ts',
  '../../registry/template-content/night-market.ts',
  '../../registry/template-content/ocean-charity.ts',
  '../../registry/template-content/origami-studio.ts',
  '../../registry/template-content/photography.ts',
  '../../registry/template-content/planetarium.ts',
  '../../registry/template-content/print-magazine.ts',
  '../../registry/template-content/product-launch.ts',
  '../../registry/template-content/record-store.ts',
  '../../registry/template-content/saas-landing.ts',
  '../../registry/template-content/security.ts',
  '../../registry/template-content/ski-resort.ts',
  '../../registry/template-content/sneaker-shop.ts',
  '../../registry/template-content/space-travel.ts',
  '../../registry/template-content/storm-tours.ts',
  '../../registry/template-content/surf-school.ts',
  '../../registry/template-content/vpn.ts',
  '../../registry/template-content/weather-app.ts',
  '../../registry/templates.mjs',
  '../../scripts/generate-templates.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: templates carry their brand (scheme, accent, sections, app layout)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    for (const [slug, [sections, scheme, backdrops = 0]] of Object.entries(TEMPLATES)) {
      await p.goto(b.url(`components.html?fw=${fw}&c=${slug}`))
      await p.waitForSelector('body[data-ready]')
      await p.waitForSelector(`#${slug} main[data-template="${slug}"]`)
      await wait(400)
      const r = await p.$eval(`#${slug} main[data-template]`, (m) => ({
        scheme: m.dataset.usScheme,
        sections: m.querySelectorAll('[data-slot="template-section"]').length,
        aside: !!m.querySelector('[data-slot="template-aside"]'),
        primary: getComputedStyle(m).getPropertyValue('--ui-primary'),
        colorScheme: getComputedStyle(m).colorScheme,
        backdrops: [...m.querySelectorAll('[data-slot="template-section"][data-backdrop]')].map((s) => !!s.querySelector('canvas') && ((b) => b && getComputedStyle(b).zIndex === '1' && b.getBoundingClientRect().height > 40)(s.querySelector(':scope > :last-child[data-slot], :scope > :last-child > [data-slot]'))),
      }))
      assert.equal(r.backdrops.length, backdrops, `${slug} has its scenes`)
      assert.ok(r.backdrops.every(Boolean), `${slug}: each scene has a canvas behind a block`)
      // The scene is seen, not only drawn: a veil once covered it whole. Down the section's edge,
      // away from the words, the picture is more than the page's one colour.
      if (backdrops) {
        const seen = async () => {
          const at = await p.$eval(`#${slug} [data-slot="template-section"][data-backdrop]`, (e) => { e.scrollIntoView({ block: 'start', behavior: 'instant' }); const q = e.getBoundingClientRect(); const y = Math.max(0, q.y); return { x: Math.max(0, q.x) + scrollX, y: y + scrollY, width: Math.min(170, q.width / 6), height: Math.min(380, q.height * 0.7, innerHeight - y) } })
          if (at.height < 40) return 0
          const png = await p.screenshot({ clip: at, encoding: 'base64', captureBeyondViewport: false })
          return p.evaluate(async (d) => { const i = new Image(); i.src = `data:image/png;base64,${d}`; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const px = x.getImageData(0, 0, c.width, c.height).data; const set = new Set(); for (let k = 0; k < px.length; k += 28) set.add(`${px[k] >> 3},${px[k + 1] >> 3},${px[k + 2] >> 3}`); return set.size }, png)
        }
        let n = 0
        for (let t = 0; t < 40 && n < 4; t++) { n = await seen(); if (n < 4) await wait(250) }
        assert.ok(n >= 4, `${slug}: the scene shows (${n} colours at its edge)`)
      }
      assert.equal(r.scheme, scheme, `${slug} is ${scheme}`)
      assert.equal(r.colorScheme, scheme)
      assert.equal(r.sections, sections, `${slug} has its sections`)
      assert.match(r.primary, /oklch/, `${slug} sets its accent`)
      assert.equal(r.aside, slug === 'analytics-dashboard')
    }
    assert.deepEqual(b.errors, [])
  })
}
