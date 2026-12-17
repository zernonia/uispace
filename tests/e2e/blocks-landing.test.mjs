// Blocks: hero, features, pricing, testimonials, CTA, FAQ, navbar, footer, logos, stats, team, contact, login, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, lastLog, pressText, box, keyboardRadios } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/app-screen.ts',
  '../../packages/core/src/blocks/contact-form.ts',
  '../../packages/core/src/blocks/cta-email.ts',
  '../../packages/core/src/blocks/faq-split.ts',
  '../../packages/core/src/blocks/hero-centered.ts',
  '../../packages/core/src/blocks/login-card.ts',
  '../../packages/core/src/blocks/logos-cycle.ts',
  '../../packages/core/src/blocks/navbar.ts',
  '../../packages/core/src/blocks/pricing-compare.ts',
  '../../packages/core/src/blocks/pricing-toggle.ts',
  '../../packages/core/src/blocks/reveal.ts',
  '../../packages/core/src/blocks/stats-counters.ts',
  '../../packages/core/src/blocks/team-grid.ts',
  '../../packages/core/src/blocks/testimonials-marquee.ts',
  '../../packages/theme/src/blocks-2.css',
  '../../packages/theme/src/blocks-3.css',
  '../../packages/theme/src/blocks.css',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/dashboard.css',
  '../../registry/_app-window.mjs',
  '../../registry/contact-form/contact-form.spec.mjs',
  '../../registry/cta-email/cta-email.spec.mjs',
  '../../registry/faq-split/faq-split.spec.mjs',
  '../../registry/hero-centered/hero-centered.spec.mjs',
  '../../registry/login-card/login-card.spec.mjs',
  '../../registry/logos-cycle/logos-cycle.spec.mjs',
  '../../registry/navbar/navbar.spec.mjs',
  '../../registry/pricing-compare/pricing-compare.spec.mjs',
  '../../registry/pricing-toggle/pricing-toggle.spec.mjs',
  '../../registry/stats-counters/stats-counters.spec.mjs',
  '../../registry/team-grid/team-grid.spec.mjs',
  '../../registry/testimonials-marquee/testimonials-marquee.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: blocks (hero, features, pricing, testimonials, CTA, FAQ, navbar, footer, logos, stats, team, contact, login)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(300)
    }
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const typeIn = async (sel, value) => { await clickSel(sel); await b.page.keyboard.type(value) }

    await visit('hero-centered')
    await wait(900)
    assert.equal(await has('#hero-centered [data-slot=hero-centered][data-visible]'), true, 'the headline rises in')
    await pressText('#hero-centered', 'Browse components')
    await wait(100)
    assert.equal(await lastLog(), 'Clicked primary')

    await visit('pricing-toggle')
    const price = () => b.page.$$eval('#pricing-toggle [data-slot=pricing-toggle-price] strong', (l) => l.map((e) => e.textContent))
    assert.deepEqual(await price(), ['$0', '$19', '$49'])
    await clickSel('#pricing-toggle [role=radio]:nth-of-type(2)')
    await wait(1000)
    assert.deepEqual(await price(), ['$0', '$182', '$470'], 'prices count to yearly')
    // The switch is UI SDK's radio group: the arrow keys move between the periods.
    await keyboardRadios('#pricing-toggle [data-part=pricing-toggle-switch]', 'pricing switch')
    await wait(1000)
    assert.deepEqual(await price(), ['$0', '$19', '$49'], 'the arrow key switches back to monthly')
    await clickSel('#pricing-toggle [role=radio]:nth-of-type(2)')
    await wait(1000)
    await pressText('#pricing-toggle', 'Get Pro')
    await wait(100)
    assert.equal(await lastLog(), 'Chose pro, yearly')

    await visit('pricing-compare')
    const cell = await b.page.$$('#pricing-compare tbody td')
    await cell[0].evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'nearest' }))
    const c = await cell[0].boundingBox()
    await b.page.mouse.move(c.x + c.width / 2, c.y + c.height / 2, { steps: 4 })
    await wait(100)
    assert.ok((await count('#pricing-compare [data-hot]')) >= 6, 'the column under the pointer lights up')

    await visit('testimonials-marquee')
    assert.equal(await count('#testimonials-marquee [data-slot=testimonials-marquee-card]'), 12)
    assert.equal(await count('#testimonials-marquee [data-slot=testimonials-marquee-card][aria-hidden=true]'), 6, 'loop copies are hidden')

    await visit('cta-email')
    await typeIn('#cta-email [data-slot=cta-email-input]', 'not-an-email')
    await b.page.keyboard.press('Enter')
    await wait(500)
    assert.match(await textOf('#cta-email [data-slot=cta-email-error]'), /doesn’t look like an email/)
    await clickSel('#cta-email [data-slot=cta-email-input]')
    await b.page.keyboard.down('Control'); await b.page.keyboard.press('a'); await b.page.keyboard.up('Control')
    await b.page.keyboard.type('ada@example.com')
    await b.page.keyboard.press('Enter')
    await wait(300)
    assert.equal(await lastLog(), 'Subscribed ada@example.com')
    assert.equal(await has('#cta-email [data-slot=cta-email-done]'), true)

    await visit('faq-split')
    const qs = await b.page.$$('#faq-split [data-slot=faq-split-question]')
    const q = await qs[1].boundingBox()
    await b.page.mouse.click(q.x + q.width / 2, q.y + q.height / 2)
    await wait(200)
    assert.deepEqual(await b.page.$$eval('#faq-split [data-slot=faq-split-question]', (l) => l.map((e) => e.getAttribute('aria-expanded'))), ['false', 'true', 'false', 'false'], 'one answer at a time')

    await visit('navbar')
    await clickSel('#navbar [data-slot=navbar-burger]')
    await wait(200)
    assert.equal(await count('#navbar nav[aria-label=Main] a[data-part=navbar-link]'), await count('#navbar [data-part=navbar-links] li:not([aria-hidden])'), 'the links are links, in a landmark')
    const link = (t) => b.page.$$eval('#navbar a[data-part=navbar-link]', (l, t) => { const e = l.find((x) => x.textContent.trim() === t); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, t)
    await b.page.mouse.click(...(await link('Pricing')))
    await wait(150)
    assert.equal(await lastLog(), 'Went to pricing')
    assert.equal(await textOf('#navbar [data-part=navbar-link][aria-current=page]'), 'Pricing')
    assert.ok(!b.page.url().includes('#pricing'), 'a press follows the link in place')
    // The narrow menu is a disclosure: Escape shuts it and focus goes back to its button.
    await clickSel('#navbar [data-slot=navbar-burger]')
    await wait(200)
    await b.page.$eval('#navbar a[data-part=navbar-link]', (e) => e.focus())
    await b.page.keyboard.press('ArrowRight')
    assert.equal(await b.page.evaluate(() => document.activeElement?.textContent.trim()), await b.page.$$eval('#navbar a[data-part=navbar-link]', (l) => l[1].textContent.trim()), 'arrow keys move between the links')
    await b.page.keyboard.press('Escape')
    await wait(200)
    assert.equal(await b.page.$eval('#navbar [data-slot=navbar-burger]', (e) => [e.getAttribute('aria-expanded'), e === document.activeElement].join()), 'false,true')

    await visit('logos-cycle')
    assert.equal(await count('#logos-cycle [data-slot=logos-cycle-cell]'), 6)

    await visit('stats-counters')
    await wait(2000)
    assert.deepEqual(await b.page.$$eval('#stats-counters dd span:not([data-slot=sr-only])', (l) => l.map((e) => e.textContent)), ['174+', '6', '98%', '2.4'], 'counts up to the values')

    await visit('team-grid')
    assert.equal(await count('#team-grid [data-slot=team-grid-inner]'), 4)

    await visit('contact-form')
    await pressText('#contact-form', 'Send message')
    await wait(150)
    assert.equal(await textOf('#contact-form [data-slot=contact-form-field] small'), 'Tell us your name.')
    await typeIn('#contact-form input[name=name]', 'Ada')
    await typeIn('#contact-form input[name=email]', 'ada@example.com')
    await typeIn('#contact-form textarea[name=message]', 'Hello from the tests!')
    await pressText('#contact-form', 'Send message')
    await wait(1000)
    assert.equal(await lastLog(), 'Sent by Ada')
    assert.equal(await has('#contact-form [data-slot=contact-form-sent]'), true)

    await visit('login-card')
    await pressText('#login-card', 'Sign in')
    await wait(500)
    assert.match(await textOf('#login-card [data-slot=login-card-error]'), /Check your email/)
    await typeIn('#login-card input[name=email]', 'ada@example.com')
    await typeIn('#login-card input[name=password]', 'secret123')
    await clickSel('#login-card [data-slot=login-card-reveal]')
    await wait(100)
    assert.equal(await b.page.$eval('#login-card input[name=password]', (e) => e.type), 'text', 'the password can be shown')
    await pressText('#login-card', 'Sign in')
    await wait(150)
    assert.equal(await lastLog(), 'Signing in ada@example.com')

    for (const s of ['hero-split', 'features-grid', 'features-bento', 'footer-columns']) {
      await visit(s)
      assert.equal(await has(`#${s} [data-slot=${s}]`), true, `${s} renders`)
    }
    assert.deepEqual(b.errors, [])
  })
}
