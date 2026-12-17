// The composed blocks (sections built from uispace components), driven with a real mouse and
// keyboard in all six frameworks: each block wires its components together, so these check that
// an event from one component reaches the others.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/dashboard-overview.ts',
  '../../packages/core/src/blocks/dashboard-uptime.ts',
  '../../packages/core/src/blocks/dashboard-deploys.ts',
  '../../packages/core/src/blocks/dashboard-funnel.ts',
  '../../packages/core/src/blocks/dashboard-contributions.ts',
  '../../packages/core/src/blocks/dashboard-goals.ts',
  '../../packages/core/src/blocks/settings-team.ts',
  '../../packages/core/src/blocks/settings-developer.ts',
  '../../packages/core/src/blocks/settings-appearance.ts',
  '../../packages/core/src/blocks/settings-security.ts',
  '../../packages/core/src/blocks/ai-chat.ts',
  '../../packages/core/src/blocks/ai-research.ts',
  '../../packages/core/src/blocks/dev-playground.ts',
  '../../packages/core/src/blocks/dev-review.ts',
  '../../packages/core/src/blocks/dev-explorer.ts',
  '../../packages/core/src/blocks/dev-incident.ts',
  '../../packages/core/src/blocks/kanban-board.ts',
  '../../packages/core/src/blocks/calendar-planner.ts',
  '../../packages/core/src/blocks/notification-center.ts',
  '../../packages/core/src/blocks/social-post.ts',
  '../../packages/core/src/blocks/product-reviews.ts',
  '../../packages/core/src/blocks/shop-cart.ts',
  '../../packages/core/src/blocks/ticket-checkout.ts',
  '../../packages/core/src/blocks/podcast-player.ts',
  '../../packages/core/src/blocks/gallery-coverflow.ts',
  '../../packages/core/src/blocks/collab-doc.ts',
  '../../packages/core/src/blocks/onboarding-setup.ts',
  '../../packages/core/src/blocks/color-studio.ts',
  '../../packages/core/src/blocks/weather-board.ts',
  '../../packages/core/src/blocks/file-manager.ts',
  '../../registry/dashboard-overview/dashboard-overview.spec.mjs',
  '../../registry/dashboard-uptime/dashboard-uptime.spec.mjs',
  '../../registry/dashboard-deploys/dashboard-deploys.spec.mjs',
  '../../registry/dashboard-funnel/dashboard-funnel.spec.mjs',
  '../../registry/dashboard-contributions/dashboard-contributions.spec.mjs',
  '../../registry/dashboard-goals/dashboard-goals.spec.mjs',
  '../../registry/settings-team/settings-team.spec.mjs',
  '../../registry/settings-developer/settings-developer.spec.mjs',
  '../../registry/settings-appearance/settings-appearance.spec.mjs',
  '../../registry/settings-security/settings-security.spec.mjs',
  '../../registry/ai-chat/ai-chat.spec.mjs',
  '../../registry/ai-research/ai-research.spec.mjs',
  '../../registry/dev-playground/dev-playground.spec.mjs',
  '../../registry/dev-review/dev-review.spec.mjs',
  '../../registry/dev-explorer/dev-explorer.spec.mjs',
  '../../registry/dev-incident/dev-incident.spec.mjs',
  '../../registry/kanban-board/kanban-board.spec.mjs',
  '../../registry/calendar-planner/calendar-planner.spec.mjs',
  '../../registry/notification-center/notification-center.spec.mjs',
  '../../registry/social-post/social-post.spec.mjs',
  '../../registry/product-reviews/product-reviews.spec.mjs',
  '../../registry/shop-cart/shop-cart.spec.mjs',
  '../../registry/ticket-checkout/ticket-checkout.spec.mjs',
  '../../registry/podcast-player/podcast-player.spec.mjs',
  '../../registry/gallery-coverflow/gallery-coverflow.spec.mjs',
  '../../registry/collab-doc/collab-doc.spec.mjs',
  '../../registry/onboarding-setup/onboarding-setup.spec.mjs',
  '../../registry/color-studio/color-studio.spec.mjs',
  '../../registry/weather-board/weather-board.spec.mjs',
  '../../registry/file-manager/file-manager.spec.mjs',
  '../../packages/theme/src/blocks-5.css',
  '../../registry/_block-parts.mjs',
])

const BLOCKS = ['dashboard-overview', 'dashboard-uptime', 'dashboard-deploys', 'dashboard-funnel', 'dashboard-contributions', 'dashboard-goals', 'settings-team', 'settings-developer', 'settings-appearance', 'settings-security', 'ai-chat', 'ai-research', 'dev-playground', 'dev-review', 'dev-explorer', 'dev-incident', 'kanban-board', 'calendar-planner', 'notification-center', 'social-post', 'product-reviews', 'shop-cart', 'ticket-checkout', 'podcast-player', 'gallery-coverflow', 'collab-doc', 'onboarding-setup', 'color-studio', 'weather-board', 'file-manager']

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
    await p.mouse.move(2, 2)
    await wait(900)
  }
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
    const i = await p.$$eval(`${scope} button`, (l, t) => l.findIndex((e) => e.textContent.trim().startsWith(t)), text)
    assert.ok(i >= 0, `no button "${text}" in ${scope}`)
    await tap(`${scope} button`, i)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  const textOf = (sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim())
  return { p, visit, tap, tapText, count, attr, textOf }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: dashboards and settings`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    // Every block draws its components.
    for (const c of BLOCKS) {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      assert.ok(await count(`#${c} [data-block] [data-slot]`) > 3, `${c} renders its parts`)
    }

    // The range tabs redraw the stat cards.
    await visit('dashboard-overview')
    await tapText('#dashboard-overview [data-slot=pill-tabs]', 'Year')
    await wait(1600)
    assert.match(await textOf('#dashboard-overview [data-slot=stat-card]'), /228,400/, 'Year shows the year’s visitors')

    // An invite joins the member list.
    await visit('settings-team')
    const members = await count('#settings-team [data-slot=member-list-member]')
    await tap('#settings-team [data-slot=invite-form-input]')
    await p.keyboard.type('lena@tally.studio,')
    // The comma turns the address into a chip, which moves the Send button: let it land first.
    await wait(300)
    await tapText('#settings-team [data-slot=invite-form]', 'Send')
    await wait(500)
    assert.equal(await count('#settings-team [data-slot=member-list-member]'), members + 1, 'the invited person joins the list')
    assert.match(await textOf('#settings-team [data-slot=settings-team-seats]'), /5 of 6/)

    // Rolling the key rewrites the example request.
    await visit('settings-developer')
    const code = await textOf('#settings-developer [data-slot=code-block]')
    await tap('#settings-developer [data-slot=api-key-rotate]')
    await wait(400)
    const roll = await p.$$('#settings-developer [data-slot=api-key] button')
    if (await textOf('#settings-developer [data-slot=code-block]') === code) {
      // Some keys ask to confirm: press the confirm button.
      await tapText('#settings-developer [data-slot=api-key]', 'Roll')
      await wait(400)
    }
    assert.ok(roll.length > 0)
    assert.notEqual(await textOf('#settings-developer [data-slot=code-block]'), code, 'the request uses the new key')

    // Dark mode paints the preview.
    await visit('settings-appearance')
    await tap('#settings-appearance [data-slot=theme-toggle]')
    assert.equal(await attr('#settings-appearance [data-slot=settings-appearance-preview]', 'data-dark'), '', 'the preview turns dark')

    // Save waits for a strong password.
    await visit('settings-security')
    assert.equal(await p.$eval('#settings-security [data-slot=block-actions] [data-slot=button]', (e) => e.disabled), true, 'Save starts disabled')
    await tap('#settings-security [data-slot=password-strength-input]')
    await p.keyboard.type('Tr0ub4dor&3-horse-staple')
    await wait(400)
    await tap('#settings-security [data-slot=block-actions] [data-slot=button]')
    assert.match(await textOf('#settings-security [data-slot=block-actions] [data-slot=button]'), /Saved/, 'a strong password saves')

    // Deploying writes the result into the log.
    await visit('dashboard-deploys')
    const lines = await count('#dashboard-deploys [data-slot=log-viewer-line]')
    await tapText('#dashboard-deploys [data-slot=deploy-pipeline]', 'Deploy')
    await p.waitForFunction(() => /production|Failed/.test(document.querySelector('#dashboard-deploys [data-slot=block-note]')?.textContent ?? ''), { timeout: 20000 })
    await wait(300)
    assert.equal(await count('#dashboard-deploys [data-slot=log-viewer-line]'), lines + 1, 'the result joins the log')

    // Finishing a task fills the ring.
    await visit('onboarding-setup')
    const before = await textOf('#onboarding-setup [data-slot=onboarding-setup-progress] b')
    await tap('#onboarding-setup [data-slot=onboarding-checklist-detail] [data-slot=button]')
    await wait(400)
    assert.notEqual(await textOf('#onboarding-setup [data-slot=onboarding-setup-progress] b'), before, 'the progress moves on')

    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: app, developer, commerce and media blocks`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    // A message gets an answer.
    await visit('ai-chat')
    const msgs = await count('#ai-chat [data-slot=chat-bubble]')
    await tap('#ai-chat [data-slot=chat-input]')
    await p.keyboard.type('How do I restyle it?')
    await p.keyboard.press('Enter')
    await wait(1700)
    assert.equal(await count('#ai-chat [data-slot=chat-bubble]'), msgs + 2, 'the message and its answer')

    // Run plays the output.
    await visit('dev-playground')
    await tapText('#dev-playground [data-slot=block-panel-head]', 'Run')
    await wait(800)
    assert.ok(await count('#dev-playground [data-slot=terminal-line]') > 0, 'Run fills the terminal')

    // Approve marks the review.
    await visit('dev-review')
    await tapText('#dev-review [data-slot=dev-review-bar]', 'Approve')
    assert.equal(await attr('#dev-review [data-slot=dev-review-bar]', 'data-verdict'), 'approved')

    // Picking a file opens it.
    await visit('dev-explorer')
    const i = await p.$$eval('#dev-explorer [data-slot=file-tree-row]', (l) => l.findIndex((e) => e.textContent.includes('package.json')))
    await tap('#dev-explorer [data-slot=file-tree-row]', i)
    assert.match(await textOf('#dev-explorer [data-slot=code-block]'), /dependencies/, 'package.json opens')

    // Posting an update moves the incident on.
    await visit('dev-incident')
    const stage = await textOf('#dev-incident [data-slot=status]')
    await tapText('#dev-incident [data-slot=block-actions]', 'Move')
    assert.notEqual(await textOf('#dev-incident [data-slot=status]'), stage, 'the stage moves on')

    // Picking a day shows its agenda.
    await visit('calendar-planner')
    await tapText('#calendar-planner [data-slot=calendar-planner-busy]', '17')
    await wait(400)
    assert.equal(await count('#calendar-planner [data-slot=agenda-event]'), 1, 'Thursday has one event')

    // Unread shows only the unread ones.
    await visit('notification-center')
    const all = await count('#notification-center [data-slot=notification-list-item]')
    await tapText('#notification-center [data-slot=pill-tabs]', 'Unread')
    await wait(400)
    assert.ok(await count('#notification-center [data-slot=notification-list-item]') < all, 'Unread filters the list')

    // Follow toggles.
    await visit('social-post')
    await tapText('#social-post [data-slot=social-post-card] header', 'Follow')
    assert.equal(await attr('#social-post [data-slot=social-post-card] header [data-slot=button]', 'aria-pressed'), 'true')

    // A star row filters the reviews.
    await visit('product-reviews')
    await tap('#product-reviews [data-slot=rating-summary-row]', 0)
    assert.equal(await count('#product-reviews [data-slot=product-reviews-item]'), 2, 'only the 5-star reviews')

    // Add to cart puts a line in the order.
    await visit('shop-cart')
    const items = await count('#shop-cart [data-slot=order-summary-line]')
    await tap('#shop-cart [data-part=product-card-sizes] [role=radio]', 2)
    await tap('#shop-cart [data-slot=product-card-add]')
    await wait(500)
    assert.equal(await count('#shop-cart [data-slot=order-summary-line]'), items + 1, 'the shoe joins the cart')

    // Paying swaps the card for the ticket.
    await visit('ticket-checkout')
    const field = async (name, v) => { await tap(`#ticket-checkout input[name=${name}]`); await p.keyboard.type(v) }
    await field('name', 'Ada Lovelace')
    await field('number', '4242424242424242')
    assert.equal(await p.$eval('#ticket-checkout input[name=number]', (e) => e.value), '4242 4242 4242 4242', 'the number is grouped')
    await field('expiry', '1229')
    await field('cvc', '123')
    await tapText('#ticket-checkout [data-slot=ticket-checkout-form]', 'Pay')
    await wait(600)
    assert.equal(await count('#ticket-checkout [data-slot=event-ticket]'), 1, 'the ticket appears')

    // Picking an episode makes it current.
    await visit('podcast-player')
    await tap('#podcast-player [data-slot=podcast-player-list] button', 2)
    assert.equal(await attr('#podcast-player [data-slot=podcast-player-list] button', 'aria-current', 2), 'true')

    // The cover in front is described.
    await visit('gallery-coverflow')
    const cap = await textOf('#gallery-coverflow [data-slot=gallery-coverflow-caption] h3')
    await drag(p, '#gallery-coverflow [data-slot=coverflow-stage]', -220, 0, { steps: 10, stepMs: 16 })
    await wait(900)
    assert.notEqual(await textOf('#gallery-coverflow [data-slot=gallery-coverflow-caption] h3'), cap, 'the caption follows the cover')

    // A picked colour joins the palette.
    await visit('color-studio')
    await tap('#color-studio [data-slot=blossom-picker-petal]', 8)
    const sw = await count('#color-studio [data-slot=color-palette] button')
    await tap('#color-studio [data-panel=pick] > [data-slot=button]')
    assert.equal(await count('#color-studio [data-slot=color-palette] button'), sw + 1, 'Add puts it in the palette')

    // The city tabs switch the weather.
    await visit('weather-board')
    await tapText('#weather-board [data-slot=pill-tabs]', 'Berlin')
    await wait(400)
    assert.match(await textOf('#weather-board [data-slot=weather-card]'), /Berlin/)

    // Picking a file shows its details.
    await visit('file-manager')
    const j = await p.$$eval('#file-manager [data-slot=file-tree-row]', (l) => l.findIndex((e) => e.textContent.includes('README')))
    await tap('#file-manager [data-slot=file-tree-row]', j)
    assert.match(await textOf('#file-manager [data-slot=data-list]'), /README\.md/, 'details name the file')

    assert.deepEqual(b.errors, [])
  })
}
