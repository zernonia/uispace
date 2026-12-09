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
  '../../registry/template-content/analytics-dashboard.ts',
  '../../registry/template-content/auth-pages.ts',
  '../../registry/template-content/blog-and-changelog.ts',
  '../../registry/template-content/company.ts',
  '../../registry/template-content/developer-tool.ts',
  '../../registry/template-content/product-launch.ts',
  '../../registry/template-content/saas-landing.ts',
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
    for (const [slug, [sections, scheme]] of Object.entries(TEMPLATES)) {
      await p.goto(b.url(`components.html?fw=${fw}&c=${slug}`))
      await p.waitForSelector('body[data-ready]')
      await p.waitForSelector(`#${slug} main[data-template="${slug}"]`)
      await wait(400)
      const r = await p.$eval(`#${slug} main[data-template]`, (m) => ({
        scheme: m.dataset.uvScheme,
        sections: m.querySelectorAll('[data-slot="template-section"]').length,
        aside: !!m.querySelector('[data-slot="template-aside"]'),
        primary: getComputedStyle(m).getPropertyValue('--ui-primary'),
        colorScheme: getComputedStyle(m).colorScheme,
      }))
      assert.equal(r.scheme, scheme, `${slug} is ${scheme}`)
      assert.equal(r.colorScheme, scheme)
      assert.equal(r.sections, slug === 'analytics-dashboard' ? sections : sections, `${slug} has its sections`)
      assert.match(r.primary, /oklch/, `${slug} sets its accent`)
      assert.equal(r.aside, slug === 'analytics-dashboard')
    }
    assert.deepEqual(b.errors, [])
  })
}
