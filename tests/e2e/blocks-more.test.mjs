// Blocks, second set: heroes, features, stats, testimonials, pricing, FAQ, CTA, blog, changelog, integrations, banner, 404, sign-up, cookies, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, button, click, lastLog, pressText, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/app-screen.ts',
  '../../packages/core/src/blocks/banner-announcement.ts',
  '../../packages/core/src/blocks/blog-grid.ts',
  '../../packages/core/src/blocks/changelog-timeline.ts',
  '../../packages/core/src/blocks/cookie-consent.ts',
  '../../packages/core/src/blocks/cta-banner.ts',
  '../../packages/core/src/blocks/cta-countdown.ts',
  '../../packages/core/src/blocks/faq-search.ts',
  '../../packages/core/src/blocks/features-alternating.ts',
  '../../packages/core/src/blocks/features-steps.ts',
  '../../packages/core/src/blocks/features-tabs.ts',
  '../../packages/core/src/blocks/hero-rotating.ts',
  '../../packages/core/src/blocks/hero-terminal.ts',
  '../../packages/core/src/blocks/integrations-grid.ts',
  '../../packages/core/src/blocks/logos-marquee.ts',
  '../../packages/core/src/blocks/not-found.ts',
  '../../packages/core/src/blocks/pricing-slider.ts',
  '../../packages/core/src/blocks/reveal.ts',
  '../../packages/core/src/blocks/signup-steps.ts',
  '../../packages/core/src/blocks/stats-cards.ts',
  '../../packages/core/src/blocks/testimonials-carousel.ts',
  '../../packages/core/src/blocks/testimonials-grid.ts',
  '../../packages/theme/src/blocks-2.css',
  '../../packages/theme/src/blocks-3.css',
  '../../packages/theme/src/blocks.css',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/dashboard.css',
  '../../registry/_app-window.mjs',
  '../../registry/banner-announcement/banner-announcement.spec.mjs',
  '../../registry/blog-grid/blog-grid.spec.mjs',
  '../../registry/changelog-timeline/changelog-timeline.spec.mjs',
  '../../registry/cookie-consent/cookie-consent.spec.mjs',
  '../../registry/cta-banner/cta-banner.spec.mjs',
  '../../registry/cta-countdown/cta-countdown.spec.mjs',
  '../../registry/faq-search/faq-search.spec.mjs',
  '../../registry/features-alternating/features-alternating.spec.mjs',
  '../../registry/features-steps/features-steps.spec.mjs',
  '../../registry/features-tabs/features-tabs.spec.mjs',
  '../../registry/hero-rotating/hero-rotating.spec.mjs',
  '../../registry/hero-terminal/hero-terminal.spec.mjs',
  '../../registry/integrations-grid/integrations-grid.spec.mjs',
  '../../registry/logos-marquee/logos-marquee.spec.mjs',
  '../../registry/not-found/not-found.spec.mjs',
  '../../registry/pricing-slider/pricing-slider.spec.mjs',
  '../../registry/signup-steps/signup-steps.spec.mjs',
  '../../registry/stats-cards/stats-cards.spec.mjs',
  '../../registry/testimonials-carousel/testimonials-carousel.spec.mjs',
  '../../registry/testimonials-grid/testimonials-grid.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: blocks, second set (heroes, features, stats, testimonials, pricing, FAQ, CTA, blog, changelog, integrations, banner, 404, sign-up, cookies)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
      await b.page.mouse.move(2, 2)
      await wait(300)
    }
    const all = (sel, fn = (e) => e.textContent.trim()) => b.page.$$eval(sel, (l, f) => l.map(new Function('e', `return (${f})(e)`)), fn.toString())
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const typeIn = async (sel, value) => { await clickSel(sel); await b.page.keyboard.type(value) }
    const clearField = async (sel) => { await clickSel(sel); await b.page.keyboard.down('Control'); await b.page.keyboard.press('a'); await b.page.keyboard.up('Control'); await b.page.keyboard.press('Backspace') }

    await visit('hero-terminal')
    await wait(2600)
    assert.equal(await textOf('#hero-terminal code span[aria-hidden=true]'), 'npx uiverse add pricing-toggle', 'the command types itself out')
    await clickSel('#hero-terminal [data-slot=hero-terminal-copy-button]')
    await wait(150)
    assert.equal(await lastLog(), 'Copied npx uiverse add pricing-toggle')
    assert.equal(await has('#hero-terminal [data-copied]'), true)

    await visit('hero-rotating')
    const word = () => textOf('#hero-rotating [data-slot=hero-rotating-word][data-active]')
    const first = await word()
    await wait(2600)
    assert.notEqual(await word(), first, 'the word changes')
    await pressText('#hero-rotating', 'Read the docs')
    await wait(100)
    assert.equal(await lastLog(), 'Clicked secondary')

    await visit('features-tabs')
    await clickSel('#features-tabs [role=tab]:nth-child(3)')
    await wait(200)
    assert.equal(await textOf('#features-tabs [data-slot=features-tabs-panel][data-active] h3'), 'Layout')
    await b.page.keyboard.press('ArrowDown')
    await wait(200)
    assert.equal(await textOf('#features-tabs [role=tab][aria-selected=true] strong'), 'Accessible', 'arrow keys move between tabs')
    assert.equal(await b.page.evaluate(() => document.activeElement.textContent.includes('Accessible')), true)

    await visit('features-steps')
    await wait(500)
    assert.equal(await has('#features-steps [data-slot=features-steps][data-visible]'), true)
    assert.equal(await count('#features-steps [data-slot=features-steps-item]'), 3)

    await visit('features-alternating')
    await b.page.$eval('#features-alternating [data-slot=features-alternating-row]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(500)
    assert.ok((await count('#features-alternating [data-slot=features-alternating-row][data-visible]')) >= 1, 'rows slide in as they appear')

    await visit('logos-marquee')
    assert.equal(await count('#logos-marquee [data-slot=logos-marquee-logo][aria-hidden=true]'), await count('#logos-marquee [data-slot=logos-marquee-logo]:not([aria-hidden])'), 'the loop copy is hidden')

    await visit('stats-cards')
    await wait(2000)
    assert.deepEqual(await all('#stats-cards [data-slot=stats-cards-value] span[aria-hidden]'), ['182,400', '3,120', '4.2 kB', '98%'], 'counts up to the values')
    assert.equal(await textOf('#stats-cards [data-slot=stats-cards-card]:nth-child(3) [data-slot=stats-cards-delta] [data-slot=sr-only]'), 'Down 6.5%')

    await visit('testimonials-carousel')
    await clickSel('#testimonials-carousel [aria-label="Next quote"]')
    await wait(200)
    assert.equal(await b.page.$eval('#testimonials-carousel [data-slot=testimonials-carousel-slide][data-active]', (e) => e.getAttribute('aria-label')), '2 of 6')
    await clickSel('#testimonials-carousel [data-slot=testimonials-carousel-dot]')
    await wait(200)
    assert.equal(await b.page.$eval('#testimonials-carousel [data-slot=testimonials-carousel-slide][data-active]', (e) => e.getAttribute('aria-label')), '1 of 6')

    await visit('testimonials-grid')
    assert.equal(await count('#testimonials-grid [data-slot=testimonials-grid-card]'), 6)
    await pressText('#testimonials-grid', 'Show 3 more')
    await wait(200)
    assert.equal(await count('#testimonials-grid [data-slot=testimonials-grid-card]'), 9)

    await visit('pricing-slider')
    const cost = () => textOf('#pricing-slider [data-slot=pricing-slider-price] strong')
    assert.equal(await cost(), '$49')
    await clickSel('#pricing-slider [data-slot=pricing-slider-range]')
    await wait(800)
    assert.equal(await cost(), '$89', 'clicking the track moves there')
    await b.page.keyboard.press('ArrowRight')
    await wait(800)
    assert.equal(await cost(), '$179', 'the price counts to match')
    await pressText('#pricing-slider', 'Start free trial')
    await wait(100)
    assert.equal(await lastLog(), 'Chose 250000 for 179')

    await visit('faq-search')
    await typeIn('#faq-search [data-slot=faq-search-input]', 'pro')
    await wait(200)
    const rows = await count('#faq-search [data-slot=faq-search-item]')
    assert.ok(rows >= 1 && rows < 4, `filters (${rows})`)
    assert.ok((await count('#faq-search [data-hit]')) >= 1, 'marks the matches')
    await b.page.keyboard.type('zzz')
    await wait(200)
    assert.equal(await has('#faq-search [data-slot=faq-search-empty]'), true)
    await pressText('#faq-search [data-slot=faq-search-empty]', 'Clear search')
    await wait(200)
    assert.equal(await count('#faq-search [data-slot=faq-search-item]'), 4)

    await visit('cta-banner')
    await pressText('#cta-banner', 'Start building')
    await wait(100)
    assert.equal(await lastLog(), 'Clicked primary')

    await visit('cta-countdown')
    assert.equal(await count('#cta-countdown [data-slot=cta-countdown-digit]'), 8)
    const left = await textOf('#cta-countdown [data-slot=cta-countdown-clock] [data-slot=sr-only]')
    assert.match(left, /^Starts in 3 days, 5 hours/)
    await wait(1200)
    assert.notEqual(await textOf('#cta-countdown [data-slot=cta-countdown-clock] [data-slot=sr-only]'), left, 'it ticks')
    await pressText('#cta-countdown', 'Notify me')
    await wait(100)
    assert.equal(await lastLog(), 'Reminder set')

    await visit('blog-grid')
    assert.equal(await count('#blog-grid [data-slot=blog-grid-card]'), 6)
    await pressText('#blog-grid', 'Engineering')
    await wait(200)
    assert.equal(await count('#blog-grid [data-slot=blog-grid-card]'), 2)
    await clickSel('#blog-grid [data-slot=blog-grid-link]')
    await wait(100)
    assert.equal(await lastLog(), 'Opened p2')

    await visit('changelog-timeline')
    assert.equal(await count('#changelog-timeline [data-slot=changelog-timeline-entry]'), 3)
    await pressText('#changelog-timeline', 'Show older releases (2)')
    await wait(200)
    assert.equal(await count('#changelog-timeline [data-slot=changelog-timeline-entry]'), 5)
    await b.page.$eval('#changelog-timeline [data-slot=changelog-timeline-entry]:nth-child(2)', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(400)
    assert.ok((await count('#changelog-timeline [data-passed]')) >= 1, 'the line lights releases it passes')

    await visit('integrations-grid')
    await typeIn('#integrations-grid [data-slot=integrations-grid-search]', 'fig')
    await wait(200)
    assert.deepEqual(await all('#integrations-grid h3'), ['Figma'])
    await clearField('#integrations-grid [data-slot=integrations-grid-search]')
    await pressText('#integrations-grid', 'Messaging')
    await wait(200)
    assert.deepEqual(await all('#integrations-grid h3'), ['Slack', 'Discord'])
    await clickSel('#integrations-grid [data-slot=integrations-grid-card]:nth-child(2) [data-slot=integrations-grid-connect]')
    await wait(150)
    assert.equal(await lastLog(), 'Connected discord')
    assert.equal(await b.page.$eval('#integrations-grid [data-slot=integrations-grid-card]:nth-child(2) [data-slot=integrations-grid-connect]', (e) => e.getAttribute('aria-pressed')), 'true')

    await visit('banner-announcement')
    await clickSel('#banner-announcement [data-slot=banner-announcement-link]')
    await wait(100)
    assert.equal(await lastLog(), 'Opened the announcement')
    await clickSel('#banner-announcement [data-slot=banner-announcement-close]')
    await wait(600)
    assert.equal(await lastLog(), 'Dismissed')
    assert.equal(await has('#banner-announcement [data-slot=banner-announcement-bar]'), false, 'the bar folds away')
    await pressText('#banner-announcement', 'Show it again')
    await wait(200)
    assert.equal(await has('#banner-announcement [data-slot=banner-announcement-bar]'), true)

    await visit('not-found')
    await typeIn('#not-found input[name=q]', 'tabs')
    await b.page.keyboard.press('Enter')
    await wait(100)
    assert.equal(await lastLog(), 'Searched tabs')
    await clickSel('#not-found [data-slot=not-found-links] li:nth-child(3) button')
    await wait(100)
    assert.equal(await lastLog(), 'Went to blocks')

    await visit('signup-steps')
    await pressText('#signup-steps', 'Continue')
    await wait(150)
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-error]'), 'Enter a valid email address.')
    await typeIn('#signup-steps input[name=email]', 'ada@example.com')
    await typeIn('#signup-steps input[name=password]', 'correct-horse')
    await pressText('#signup-steps', 'Continue')
    await wait(300)
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-progress] [aria-current=step]'), '2Profile')
    await pressText('#signup-steps', 'Continue')
    await wait(150)
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-error]'), 'Tell us your name.')
    await typeIn('#signup-steps input[name=name]', 'Ada Lovelace')
    await clickSel('#signup-steps [data-slot=signup-steps-chip]:nth-of-type(2) span')
    await pressText('#signup-steps', 'Continue')
    await wait(300)
    await clickSel('#signup-steps [data-slot=signup-steps-plan]:nth-child(2)')
    await pressText('#signup-steps', 'Create account')
    await wait(200)
    assert.equal(await lastLog(), 'Welcome Ada Lovelace, Designer, pro')
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-done] h3'), 'Welcome, Ada')

    await visit('cookie-consent')
    await pressText('#cookie-consent', 'Customize')
    await wait(400)
    await clickSel('#cookie-consent [data-slot=cookie-consent-kind]:nth-child(3) [role=switch]')
    await clickSel('#cookie-consent [data-slot=cookie-consent-kind]:nth-child(1) [role=switch]')
    await wait(100)
    assert.deepEqual(await all('#cookie-consent [role=switch]', (e) => e.getAttribute('aria-checked')), ['true', 'true', 'true'], 'the required kind stays on')
    await pressText('#cookie-consent', 'Save choices')
    await wait(600)
    assert.equal(await lastLog(), 'Accepted necessary, analytics, marketing')
    assert.equal(await has('#cookie-consent [data-slot=cookie-consent-saved]'), true)

    assert.deepEqual(b.errors, [])
  })
}
