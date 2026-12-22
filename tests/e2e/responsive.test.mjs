// Phone widths: nothing may widen the page (a page that scrolls sideways) at 320 and 390px, in all
// six frameworks. One component per kind of layout that once did, plus what replaced the wide
// version: the sidebar's bar form, a table that scrolls inside its card, the map's single layout.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/theme/src/*.css',
  '../../packages/core/src/components/{sidebar,data-table,confetti,toc}.ts',
  '../../packages/maps/src/dot-map.ts',
  '../../registry/{sidebar,data-table,confetti,resource-library,feedback-form}/*.mjs',
  '../../registry/templates.mjs',
])

const FIT = [
  'resource-library', 'confetti', 'device-frame--browser', 'heatmap-chart', 'column-chart--monthly', 'sunburst-chart',
  'steps--done', 'api-key', 'integration-hub', 'activity-rings', 'radial-bar-chart', 'animated-beam', 'photo-cropper',
  'features-alternating', 'sign-contract', 'feedback-form', 'hero-waitlist', 'analytics-dashboard',
]

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: components fit a phone`, async () => {
    b.errors.length = 0
    const p = b.page
    const visit = async (c, width = 390) => {
      await p.setViewport({ width, height: 844 })
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]', { timeout: 60_000 })
      await wait(300)
    }
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    const wide = []
    for (const c of FIT) {
      await visit(c)
      for (const width of [390, 320]) {
        await p.setViewport({ width, height: 844 })
        await wait(250)
        const n = await over()
        if (n > 0) wide.push(`${c} at ${width}px: ${n}px`)
      }
    }
    assert.deepEqual(wide, [], 'no page scrolls sideways')

    // The app template's sidebar: a bar with a menu button; Escape and choosing a page close it.
    const side = () => p.$eval('[data-slot=sidebar]', (e) => ({ form: e.dataset.narrow, open: e.querySelector('[data-slot=sidebar-toggle]').getAttribute('aria-expanded'), nav: getComputedStyle(e.querySelector('[data-slot=sidebar-nav]')).visibility, focus: document.activeElement?.dataset.slot }))
    const press = async (sel, i = 0) => {
      const r = await (await p.$$(sel))[i].boundingBox()
      await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2)
      await wait(450)
    }
    await visit('analytics-dashboard')
    assert.deepEqual([(await side()).form, (await side()).open, (await side()).nav], ['closed', 'false', 'hidden'])
    await press('[data-slot=sidebar-toggle]')
    assert.deepEqual([(await side()).form, (await side()).open, (await side()).nav], ['open', 'true', 'visible'])
    await p.keyboard.press('Tab')
    assert.equal((await side()).focus, 'sidebar-link', 'Tab goes into the menu')
    await p.keyboard.press('Escape')
    await wait(400)
    assert.deepEqual([(await side()).form, (await side()).focus], ['closed', 'sidebar-toggle'], 'Escape closes it and gives focus back')
    await press('[data-slot=sidebar-toggle]')
    await press('[data-slot=sidebar-link]', 1)
    assert.equal((await side()).form, 'closed', 'choosing a page closes it')
    assert.match(await p.$eval('[data-slot=sidebar-link][aria-current]', (e) => e.textContent), /Revenue/)
    await p.setViewport({ width: 1200, height: 844 })
    await p.$eval('[data-template]', (e) => { e.style.width = '1100px' })
    await wait(400)
    assert.equal((await side()).form, undefined, 'a sidebar again when there is room')

    // A table wider than its card is a Tab stop with a name; one that fits is not.
    await visit('invoice-card', 320)
    const table = () => p.$eval('[data-slot=data-table]', (e) => ({ wide: e.scrollWidth > e.clientWidth + 1, tab: e.getAttribute('tabindex'), role: e.getAttribute('role'), name: e.getAttribute('aria-label') }))
    const narrow = await table()
    assert.ok(narrow.wide)
    assert.deepEqual([narrow.tab, narrow.role], ['0', 'region'])
    assert.match(narrow.name, /^Table: /)
    await p.focus('[data-slot=data-table]')
    await p.keyboard.press('ArrowRight')
    await wait(200)
    assert.ok(await p.$eval('[data-slot=data-table]', (e) => e.scrollLeft) > 0, 'the arrow keys scroll it')
    await p.setViewport({ width: 1200, height: 844 })
    await p.$eval('[data-slot=invoice-card]', (e) => { e.style.cssText += ';width:800px;max-width:none' })
    await wait(300)
    assert.deepEqual([(await table()).wide, (await table()).tab], [false, null])

    // The dot map lays its land out quickly (it took seconds when each dot was tested on its own).
    await p.goto(b.url(`components.html?fw=${fw}&c=dot-map`))
    await p.waitForSelector('body[data-ready]', { timeout: 60_000 })
    const dots = await p.$eval('[data-slot=dot-map-dots]', (e) => e.getAttribute('d').split('M').slice(1).map((d) => parseFloat(d)))
    assert.ok(dots.length > 1000 && dots.length < 3000, `${dots.length} dots`)
    const slow = await p.evaluate(() => performance.now())
    assert.ok(slow < 15_000, `ready after ${Math.round(slow)}ms`)

    assert.deepEqual(b.errors, [])
  })
}
