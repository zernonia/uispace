// The fourth set of blocks, driven with a real mouse and keyboard in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, keyboardRadios } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/blog-featured.ts',
  '../../packages/core/src/blocks/careers-list.ts',
  '../../packages/core/src/blocks/case-study.ts',
  '../../packages/core/src/blocks/checkout-summary.ts',
  '../../packages/core/src/blocks/contact-split.ts',
  '../../packages/core/src/blocks/cta-download.ts',
  '../../packages/core/src/blocks/dashboard-activity.ts',
  '../../packages/core/src/blocks/dashboard-orders.ts',
  '../../packages/core/src/blocks/events-list.ts',
  '../../packages/core/src/blocks/features-compare.ts',
  '../../packages/core/src/blocks/features-list.ts',
  '../../packages/core/src/blocks/features-scroll.ts',
  '../../packages/core/src/blocks/footer-newsletter.ts',
  '../../packages/core/src/blocks/hero-app.ts',
  '../../packages/core/src/blocks/hero-search.ts',
  '../../packages/core/src/blocks/hero-waitlist.ts',
  '../../packages/core/src/blocks/inbox-split.ts',
  '../../packages/core/src/blocks/navbar-mega.ts',
  '../../packages/core/src/blocks/onboarding-welcome.ts',
  '../../packages/core/src/blocks/podcast-episodes.ts',
  '../../packages/core/src/blocks/pricing-single.ts',
  '../../packages/core/src/blocks/product-detail.ts',
  '../../packages/core/src/blocks/product-grid.ts',
  '../../packages/core/src/blocks/resource-library.ts',
  '../../packages/core/src/blocks/reveal.ts',
  '../../packages/core/src/blocks/reviews-summary.ts',
  '../../packages/core/src/blocks/settings-billing.ts',
  '../../packages/core/src/blocks/settings-notifications.ts',
  '../../packages/core/src/blocks/settings-profile.ts',
  '../../packages/core/src/blocks/status-page.ts',
  '../../packages/core/src/blocks/team-members.ts',
  '../../packages/core/src/define.ts',
  '../../packages/theme/src/blocks-4.css',
  '../../packages/theme/src/blocks.css',
  '../../registry/blog-featured/blog-featured.spec.mjs',
  '../../registry/careers-list/careers-list.spec.mjs',
  '../../registry/case-study/case-study.spec.mjs',
  '../../registry/checkout-summary/checkout-summary.spec.mjs',
  '../../registry/contact-split/contact-split.spec.mjs',
  '../../registry/cta-download/cta-download.spec.mjs',
  '../../registry/dashboard-activity/dashboard-activity.spec.mjs',
  '../../registry/dashboard-orders/dashboard-orders.spec.mjs',
  '../../registry/events-list/events-list.spec.mjs',
  '../../registry/features-compare/features-compare.spec.mjs',
  '../../registry/features-list/features-list.spec.mjs',
  '../../registry/features-scroll/features-scroll.spec.mjs',
  '../../registry/footer-newsletter/footer-newsletter.spec.mjs',
  '../../registry/hero-app/hero-app.spec.mjs',
  '../../registry/hero-search/hero-search.spec.mjs',
  '../../registry/hero-waitlist/hero-waitlist.spec.mjs',
  '../../registry/inbox-split/inbox-split.spec.mjs',
  '../../registry/navbar-mega/navbar-mega.spec.mjs',
  '../../registry/onboarding-welcome/onboarding-welcome.spec.mjs',
  '../../registry/podcast-episodes/podcast-episodes.spec.mjs',
  '../../registry/pricing-single/pricing-single.spec.mjs',
  '../../registry/product-detail/product-detail.spec.mjs',
  '../../registry/product-grid/product-grid.spec.mjs',
  '../../registry/resource-library/resource-library.spec.mjs',
  '../../registry/reviews-summary/reviews-summary.spec.mjs',
  '../../registry/settings-billing/settings-billing.spec.mjs',
  '../../registry/settings-notifications/settings-notifications.spec.mjs',
  '../../registry/settings-profile/settings-profile.spec.mjs',
  '../../registry/status-page/status-page.spec.mjs',
  '../../registry/team-members/team-members.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
    await p.mouse.move(2, 2)
    await wait(900)
  }
  // Click the i-th match with the mouse, after bringing it into view.
  const tap = async (sel, i = 0) => {
    const at = await p.$$eval(sel, (l, i) => {
      const e = l[i]
      if (!e) return null
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    }, i)
    assert.ok(at, `nothing matches ${sel} [${i}]`)
    await p.mouse.click(...at)
    await wait(350)
  }
  const tapText = async (scope, text) => {
    const i = await p.$$eval(`${scope} :is(button, [role=radio], [role=tab])`, (l, t) => l.findIndex((e) => e.textContent.trim() === t), text)
    assert.ok(i >= 0, `no button "${text}" in ${scope}`)
    await tap(`${scope} :is(button, [role=radio], [role=tab])`, i)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
  return { p, visit, tap, tapText, count, attr, textOf }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: heroes, features, stories and content blocks`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)
    const field = async (sel, value) => {
      await tap(sel)
      await p.keyboard.type(value)
    }

    await visit('hero-waitlist')
    await field('#hero-waitlist input[type=email]', 'nope')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.match(await textOf('#hero-waitlist [data-slot=hero-waitlist-error]'), /email/i, 'a bad address is refused')
    await tap('#hero-waitlist input[type=email]')
    await p.keyboard.type('@uispace.dev')
    await tap('#hero-waitlist [data-slot=hero-waitlist-form] [data-slot=button]')
    await wait(1400)
    assert.match(await textOf('#hero-waitlist [data-slot=hero-waitlist-place] b'), /#2,419/, 'you get the next place in line')

    await visit('hero-app')
    await tap('#hero-app [data-slot=hero-app-dots] button', 2)
    assert.equal(await attr('#hero-app [data-slot=hero-app-dots] button', 'aria-current', 2), 'true')

    await visit('hero-search')
    await tapText('#hero-search [data-slot=hero-search-popular]', 'Pricing')
    assert.equal(await p.$eval('#hero-search input[type=search]', (e) => e.value), 'Pricing', 'a popular search fills the box')
    assert.match(await textOf('#hero-search [data-slot=hero-search-result]'), /Pricing/)

    await visit('features-scroll')
    await tap('#features-scroll [data-slot=features-scroll-step] button', 2)
    assert.equal(await attr('#features-scroll [data-slot=features-scroll-scene]', 'data-active', 2), '')

    await visit('features-compare')
    const rows = await count('#features-compare [data-slot=features-compare-row]')
    await tap('#features-compare [data-slot=features-compare-switch] button')
    assert.ok(await count('#features-compare [data-slot=features-compare-row]') < rows, 'only the differences stay')

    await visit('features-list')
    await tap('#features-list [data-slot=features-list-item] > button', 2)
    assert.equal(await attr('#features-list [data-slot=features-list-item]', 'data-open', 2), '')
    assert.equal(await count('#features-list [data-slot=features-list-item][data-open]'), 1)

    await visit('case-study')
    await wait(2400)
    assert.equal(await p.$eval('#case-study [data-slot=case-study-metric] dd b', (e) => getComputedStyle(e).getPropertyValue('--us-count').trim()), '38', 'the figure counts up to its value')

    await visit('reviews-summary')
    const all = await count('#reviews-summary [data-slot=reviews-summary-review]')
    await tap('#reviews-summary [data-slot=reviews-summary-bars] button')
    assert.ok(await count('#reviews-summary [data-slot=reviews-summary-review]') < all, 'a bar filters the reviews')
    await tap('#reviews-summary [data-slot=reviews-summary-meta] button')
    assert.equal(await attr('#reviews-summary [data-slot=reviews-summary-meta] button', 'aria-pressed'), 'true')

    await visit('pricing-single')
    const total = await textOf('#pricing-single [data-slot=pricing-single-total] b')
    await tap('#pricing-single [data-slot=pricing-single-seats] button', 1)
    assert.notEqual(await textOf('#pricing-single [data-slot=pricing-single-total] b'), total, 'a seat changes the total')
    await tapText('#pricing-single [data-part=pricing-single-period]', 'Monthly')
    assert.match(await textOf('#pricing-single [data-slot=pricing-single-per] b'), /\$24/)

    await visit('cta-download')
    await tapText('#cta-download [data-part=cta-download-platforms]', 'Windows')
    assert.match(await textOf('#cta-download [data-slot=cta-download-button]'), /Windows/)
    await tap('#cta-download [data-slot=cta-download-button]')
    await wait(1500)
    assert.equal(await attr('#cta-download [data-slot=cta-download-button]', 'data-done'), '')

    await visit('blog-featured')
    const side = await textOf('#blog-featured [data-slot=blog-featured-item] b')
    await tap('#blog-featured [data-slot=blog-featured-item]')
    assert.equal(await textOf('#blog-featured [data-slot=blog-featured-lead] h3'), side, 'a side post comes to the front')

    await visit('events-list')
    await tapText('#events-list [data-part=events-list-chips]', 'Online')
    assert.equal(await count('#events-list [data-slot=events-list-event]'), 2)
    await tapText('#events-list [data-part=events-list-chips]', 'All')
    await tap('#events-list [data-slot=events-list-rsvp]', 1)
    assert.equal(await attr('#events-list [data-slot=events-list-rsvp]', 'aria-pressed', 1), 'true')
    assert.match(await textOf('#events-list [data-slot=events-list-seats]'), /3 places/, 'the seats count down')

    await visit('careers-list')
    await field('#careers-list input[type=search]', 'design')
    await wait(300)
    assert.equal(await count('#careers-list [data-slot=careers-list-job]'), 1, 'search filters as you type')

    await visit('podcast-episodes')
    await tap('#podcast-episodes [data-slot=podcast-episodes-lead] [data-slot=podcast-episodes-play]')
    await wait(900)
    assert.equal(await attr('#podcast-episodes [data-slot=podcast-episodes-lead]', 'data-playing'), '')
    assert.match(await textOf('#podcast-episodes [data-slot=podcast-episodes-bar] small'), /\//, 'the clock runs')

    await visit('resource-library')
    await tapText('#resource-library [data-part=resource-library-tabs]', 'Templates')
    assert.equal(await count('#resource-library [data-slot=resource-library-card]'), 2)

    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: app, commerce and site blocks`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    await visit('dashboard-orders')
    await tapText('#dashboard-orders [data-part=dashboard-orders-tabs]', 'Paid2')
    assert.equal(await count('#dashboard-orders [data-slot=dashboard-orders-group]'), 2)
    await tap('#dashboard-orders [data-slot=dashboard-orders-group] [data-slot=dashboard-orders-row]')
    assert.equal(await count('#dashboard-orders [data-slot=dashboard-orders-detail]'), 1, 'a row opens in place')
    await tap('#dashboard-orders [data-slot=dashboard-orders-detail] [data-slot=button]')
    assert.equal(await count('#dashboard-orders [data-slot=dashboard-orders-group]'), 1, 'the refunded order leaves the Paid tab')

    await visit('dashboard-activity')
    const n = await count('#dashboard-activity [data-slot=dashboard-activity-item][data-fresh]')
    await wait(2900)
    assert.ok(await count('#dashboard-activity [data-slot=dashboard-activity-item][data-fresh]') > n, 'live events arrive')
    await tap('#dashboard-activity [data-slot=dashboard-activity-live]')
    assert.equal(await attr('#dashboard-activity [data-slot=dashboard-activity-live]', 'aria-pressed'), 'false')

    await visit('settings-profile')
    assert.equal(await p.$eval('#settings-profile input[name=name]', (e) => e.value), 'Ada Lovelace', 'fields start from the profile')
    await tap('#settings-profile input[name=name]')
    await p.keyboard.type(' King')
    await wait(200)
    assert.equal(await attr('#settings-profile [data-slot=settings-profile-card]', 'data-dirty'), '', 'an edit brings up the bar')
    await wait(500)
    await tapText('#settings-profile [data-slot=settings-profile-bar]', 'Save')
    assert.equal(await count('#settings-profile [data-slot=settings-profile-saved]'), 1)

    await visit('settings-billing')
    await tapText('#settings-billing [data-slot=settings-billing-current]', 'Change plan')
    await keyboardRadios('#settings-billing [data-part=settings-billing-plans]', 'plan picker')
    await tap('#settings-billing [data-part=settings-billing-plans] [role=radio]', 2)
    await tapText('#settings-billing [data-slot=settings-billing-choose]', 'Switch plan')
    assert.equal(await textOf('#settings-billing [data-slot=settings-billing-current] b'), 'Team')

    await visit('settings-notifications')
    const checked = await count('#settings-notifications [aria-checked=true]')
    await tap('#settings-notifications [data-head] button', 2)
    assert.equal(await count('#settings-notifications [aria-checked=true]'), checked + 4, 'a heading turns on its whole column')
    await tap('#settings-notifications [data-slot=settings-notifications-pause] button')
    assert.equal(await attr('#settings-notifications [data-slot=settings-notifications]', 'data-paused'), '')

    await visit('inbox-split')
    await tap('#inbox-split [data-slot=inbox-split-open]', 2)
    assert.match(await textOf('#inbox-split [data-slot=inbox-split-message] h3'), /Angular/)
    const mails = await count('#inbox-split [data-slot=inbox-split-item]')
    await tapText('#inbox-split [data-slot=inbox-split-tools]', 'Archive')
    assert.equal(await count('#inbox-split [data-slot=inbox-split-item]'), mails - 1)
    await tap('#inbox-split [data-slot=inbox-split-star]', 1)
    assert.equal(await attr('#inbox-split [data-slot=inbox-split-star]', 'aria-pressed', 1), 'true')

    await visit('team-members')
    await tap('#team-members [data-slot=team-members-card] > button', 1)
    await wait(400)
    assert.equal(await attr('#team-members [data-slot=team-members-card]', 'data-flipped', 1), '')

    await visit('onboarding-welcome')
    assert.equal(await p.$eval('#onboarding-welcome [data-slot=onboarding-welcome-nav] [data-variant=solid]', (e) => e.disabled), true, 'Continue waits for an answer')
    await tap('#onboarding-welcome [data-part=onboarding-welcome-chips] [role=radio]', 0)
    await tapText('#onboarding-welcome [data-slot=onboarding-welcome-nav]', 'Continue')
    await wait(500)
    await tap('#onboarding-welcome [data-slot=onboarding-welcome-step]:nth-child(2) button', 1)
    await tapText('#onboarding-welcome [data-slot=onboarding-welcome-nav]', 'Finish')
    await wait(400)
    assert.equal(await attr('#onboarding-welcome [data-slot=onboarding-welcome-card]', 'data-last'), '')

    await visit('product-detail')
    await tap('#product-detail [data-slot=product-detail-add]')
    assert.equal(await attr('#product-detail [data-part=product-detail-sizes]', 'data-warn'), '', 'a size is required')
    await tap('#product-detail [data-part=product-detail-sizes] [role=radio]', 3)
    await tap('#product-detail [data-slot=product-detail-qty] button', 1)
    await tap('#product-detail [data-slot=product-detail-add]')
    await wait(1000)
    assert.equal(await textOf('#product-detail [data-slot=product-detail-bag] b'), '2', 'the bag counts what was added')
    await tap('#product-detail [data-slot=product-detail-thumbs] button', 2)
    assert.equal(await attr('#product-detail [data-slot=product-detail-thumbs] button', 'aria-current', 2), 'true')

    await visit('product-grid')
    await tapText('#product-grid [data-part=product-grid-cats]', 'Shoes')
    assert.equal(await count('#product-grid [data-slot=product-grid-card]'), 2)
    await tapText('#product-grid [data-part=product-grid-sort]', 'Price ↑')
    assert.match(await textOf('#product-grid [data-slot=product-grid-card] [data-slot=product-grid-body] > b'), /115/, 'cheapest first')
    await tap('#product-grid [data-slot=product-grid-save]')
    assert.equal(await attr('#product-grid [data-slot=product-grid-save]', 'aria-pressed'), 'true')

    await visit('checkout-summary')
    const before = await textOf('#checkout-summary [data-slot=checkout-summary-total] dd')
    await tap('#checkout-summary [data-part=checkout-summary-options] [role=radio]', 1)
    assert.notEqual(await textOf('#checkout-summary [data-slot=checkout-summary-total] dd'), before, 'express adds to the total')
    await tap('#checkout-summary [data-slot=checkout-summary-place]')
    await wait(1500)
    assert.equal(await count('#checkout-summary [data-slot=checkout-summary-done]'), 1)

    await visit('footer-newsletter')
    await tap('#footer-newsletter input[type=email]')
    await p.keyboard.type('ada@northwind.io')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.equal(await count('#footer-newsletter [data-slot=footer-newsletter-thanks]'), 1)

    await visit('navbar-mega')
    // The preview is narrow, so the bar folds into its menu button.
    await tap('#navbar-mega [data-slot=navbar-mega-burger]')
    assert.equal(await attr('#navbar-mega [data-slot=navbar-mega-burger]', 'aria-expanded'), 'true')
    assert.equal(await count('#navbar-mega [data-slot=navbar-mega-sheet]'), 1, 'the menu button unfolds the sheet')
    await tapText('#navbar-mega [data-slot=navbar-mega-sheet]', 'Blocks')
    assert.equal(await count('#navbar-mega [data-slot=navbar-mega-sheet]'), 0, 'choosing a link closes it')
    await tap('#navbar-mega [data-slot=navbar-mega-burger]')
    await p.keyboard.press('Escape')
    await wait(200)
    assert.equal(await p.$eval('#navbar-mega [data-slot=navbar-mega-burger]', (e) => [e.getAttribute('aria-expanded'), e === document.activeElement].join()), 'false,true', 'Escape shuts the menu, focus back on its button')
    // Wide: the menus are a NavigationMenu sharing one viewport.
    await p.$eval('#navbar-mega [data-slot=navbar-mega]', (e) => { e.style.width = '980px'; e.style.maxWidth = 'none' })
    await wait(200)
    const T = '#navbar-mega [data-part=navbar-mega-trigger]'
    const [tx, ty] = await p.$eval(T, (e) => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.move(tx, ty)
    await wait(600)
    assert.equal(await attr(T, 'aria-expanded'), 'true', 'hovering a trigger opens its menu')
    assert.ok(await count('#navbar-mega [data-part=navbar-mega-panel] [data-part=navbar-mega-item]') > 0, 'the panel sits in the viewport')
    await p.mouse.move(2, 2)
    await wait(700)
    assert.equal(await attr(T, 'aria-expanded'), 'false', 'leaving closes it')
    await p.$eval(T, (e) => e.focus())
    await p.keyboard.press('Enter')
    await wait(400)
    assert.equal(await attr(T, 'aria-expanded'), 'true', 'Enter opens it')
    await p.keyboard.press('Escape')
    await wait(400)
    assert.equal(await p.$eval(T, (e) => [e.getAttribute('aria-expanded'), e === document.activeElement].join()), 'false,true', 'Escape closes it and focus stays on its trigger')
    await p.keyboard.press('ArrowDown')
    await wait(400)
    assert.equal(await p.evaluate(() => document.activeElement?.getAttribute('data-part')), 'navbar-mega-item', 'ArrowDown opens it and moves into the panel')
    const title = await p.evaluate(() => document.activeElement.querySelector('b').textContent)
    await p.keyboard.press('Enter')
    await wait(400)
    assert.ok((await p.$eval('#log', (e) => e.textContent)).length > 0)
    assert.equal(await attr(T, 'aria-expanded'), 'false', 'following a link closes the menu')
    assert.ok(!p.url().includes('#'), `${title}: followed in place`)

    await visit('contact-split')
    await tap('#contact-split [data-slot=contact-split-form] [type=submit]')
    await wait(300)
    assert.match(await textOf('#contact-split [data-slot=contact-split-error]'), /name/i)
    await tap('#contact-split input[name=name]')
    await p.keyboard.type('Ada Lovelace')
    await tap('#contact-split input[name=email]')
    await p.keyboard.type('ada@northwind.io')
    await tap('#contact-split textarea[name=message]')
    await p.keyboard.type('Do you offer a team licence for twelve people?')
    await tap('#contact-split [data-slot=contact-split-form] [type=submit]')
    await wait(1300)
    assert.match(await textOf('#contact-split [data-slot=contact-split-done] h3'), /Ada/)

    await visit('status-page')
    assert.equal(await attr('#status-page [data-slot=status-page-banner]', 'data-state'), 'degraded')
    await tap('#status-page [data-slot=status-page-more]')
    assert.equal(await count('#status-page [data-slot=status-page-updates] li'), 2)
    await tapText('#status-page [data-slot=status-page-head]', 'Subscribe to updates')
    assert.match(await textOf('#status-page [data-slot=status-page-head] [data-slot=button]'), /Subscribed/)

    assert.deepEqual(b.errors, [])
  })
}
