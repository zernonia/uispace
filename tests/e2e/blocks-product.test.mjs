// Dashboard and product blocks, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, rect, pressText } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/app-screen.ts',
  '../../packages/core/src/blocks/bento-product.ts',
  '../../packages/core/src/blocks/dashboard-kpis.ts',
  '../../packages/core/src/blocks/dashboard-revenue.ts',
  '../../packages/core/src/blocks/dashboard-traffic.ts',
  '../../packages/core/src/blocks/features-showcase.ts',
  '../../packages/core/src/blocks/hero-product.ts',
  '../../packages/core/src/blocks/reveal.ts',
  '../../packages/core/src/components/chart-kit.ts',
  '../../packages/theme/src/blocks-2.css',
  '../../packages/theme/src/blocks-3.css',
  '../../packages/theme/src/blocks.css',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/dashboard.css',
  '../../registry/_app-window.mjs',
  '../../registry/_chart-parts.mjs',
  '../../registry/bento-product/bento-product.spec.mjs',
  '../../registry/dashboard-kpis/dashboard-kpis.spec.mjs',
  '../../registry/dashboard-revenue/dashboard-revenue.spec.mjs',
  '../../registry/dashboard-traffic/dashboard-traffic.spec.mjs',
  '../../registry/features-showcase/features-showcase.spec.mjs',
  '../../registry/hero-product/hero-product.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: dashboard blocks (KPIs, revenue, traffic)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
      await p.mouse.move(2, 2)
      await wait(1600)
    }
    const count = async (sel) => (await p.$$(sel)).length
    const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)

    await visit('dashboard-kpis')
    assert.equal(await count('#dashboard-kpis [data-slot=dashboard-kpis-card]'), 4)
    assert.equal(await textOf('#dashboard-kpis [data-slot=dashboard-kpis-card]:first-child [data-slot=dashboard-kpis-value] [aria-hidden]'), '$48,210', 'the number counts up to its value')
    assert.equal(await count('#dashboard-kpis [data-slot=sparkline]'), 4)
    assert.match(await textOf('#dashboard-kpis [data-slot=dashboard-kpis-card]:nth-child(3) [data-slot=dashboard-delta]'), /down 0\.6%/)

    await visit('dashboard-revenue')
    const area = () => attr('#dashboard-revenue [data-slot=area-chart-line]', 'd')
    const before = await area()
    await pressText('#dashboard-revenue', '12M')
    await wait(1400)
    assert.equal(await attr('#dashboard-revenue [data-slot=dashboard-range]:nth-child(3)', 'aria-pressed'), 'true')
    assert.equal(await textOf('#dashboard-revenue [data-slot=dashboard-total] b'), '$1,824,000', 'the total counts to the new range')
    assert.notEqual(await area(), before, 'the area chart morphs to the new rows')
    assert.equal(await count('#dashboard-revenue [data-slot=area-chart-label]'), 12)
    assert.match(await p.$eval('#log', (e) => e.textContent), /Showing 12m/)

    await visit('dashboard-traffic')
    assert.equal(await count('#dashboard-traffic [data-slot=column-chart-group]'), 7, 'a column per day')
    await pressText('#dashboard-traffic', 'Sources')
    await wait(600)
    assert.equal(await attr('#dashboard-traffic [role=tab]:nth-child(2)', 'aria-selected'), 'true')
    assert.match(await textOf('#dashboard-traffic [data-slot=bar-list-row]'), /Google/)
    await p.keyboard.press('ArrowRight')
    await wait(500)
    assert.equal(await attr('#dashboard-traffic [role=tab]:nth-child(3)', 'aria-selected'), 'true', 'arrow keys move between tabs')
    assert.match(await textOf('#dashboard-traffic [data-slot=bar-list-row]'), /United States/)

    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: product blocks (hero with the app, feature showcase, product bento)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
      await p.mouse.move(2, 2)
      await wait(2200)
    }
    const count = async (sel) => (await p.$$(sel)).length
    const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)

    await visit('hero-product')
    assert.equal(await textOf('#hero-product [data-slot=hero-product-mark]'), 'coffee gets cold', 'the phrase is marked')
    assert.equal((await textOf('#hero-product h1')).replace(/\s+/g, ' '), 'Get paid before the coffee gets cold')
    assert.equal(await count('#hero-product [data-slot=app-row]:not([data-head])'), 5)
    assert.equal(await textOf('#hero-product [data-slot=app-row]:nth-child(2) [data-slot=app-lead] i'), 'HO')
    assert.equal(await attr('#hero-product [data-slot=app-window]', 'aria-hidden'), 'true')
    await pressText('#hero-product', 'Start a free month')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Clicked primary/)

    await visit('features-showcase')
    assert.equal(await count('#features-showcase [role=tab]'), 4)
    assert.equal(await count('#features-showcase [data-slot=features-showcase-screen][data-side=here]'), 1)
    const tab = await rect('#features-showcase [role=tab]:nth-child(3)')
    await p.mouse.click(tab.x + tab.w / 2, tab.y + tab.h / 2)
    await wait(700)
    assert.equal(await attr('#features-showcase [role=tab]:nth-child(3)', 'aria-selected'), 'true')
    assert.match(await textOf('#features-showcase [data-side=here] [data-slot=app-head]'), /Clients/)
    assert.equal(await count('#features-showcase [data-slot=features-showcase-screen][data-side=before]'), 2, 'earlier screens wait above')
    await p.keyboard.press('ArrowDown')
    await wait(600)
    assert.equal(await attr('#features-showcase [role=tab]:nth-child(4)', 'aria-selected'), 'true', 'arrow keys move between features')
    assert.equal(await count('#features-showcase [data-side=here] [data-slot=app-stat]'), 3)

    await visit('bento-product')
    assert.equal(await count('#bento-product [data-slot=bento-product-card]'), 4)
    assert.equal(await textOf('#bento-product [data-kind=metric] b'), '$42,915', 'the number counts up')
    assert.equal(await textOf('#bento-product [data-slot=bento-product-query] span'), 'invoice marlow', 'the palette types its query')
    assert.equal(await count('#bento-product [data-kind=bars] [data-slot=bento-product-bars] span'), 10)
    assert.equal(await count('#bento-product [data-kind=activity] [data-slot=bento-product-line]'), 3)

    assert.deepEqual(b.errors, [])
  })
}
