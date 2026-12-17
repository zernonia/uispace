// The second set of composed blocks (sections built from uispace components), driven with a real mouse and
// keyboard in all six frameworks: each block wires its components together, so these check that
// an event from one component reaches the others.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/revenue-mix.ts',
  '../../packages/core/src/blocks/team-skills.ts',
  '../../packages/core/src/blocks/deals-pipeline.ts',
  '../../packages/core/src/blocks/activity-rings.ts',
  '../../packages/core/src/blocks/sales-leaderboard.ts',
  '../../packages/core/src/blocks/orders-table.ts',
  '../../packages/core/src/blocks/budget-planner.ts',
  '../../packages/core/src/blocks/focus-session.ts',
  '../../packages/core/src/blocks/habit-tracker.ts',
  '../../packages/core/src/blocks/launch-countdown.ts',
  '../../packages/core/src/blocks/shortcuts-panel.ts',
  '../../packages/core/src/blocks/api-explorer.ts',
  '../../packages/core/src/blocks/site-preview.ts',
  '../../packages/core/src/blocks/integration-hub.ts',
  '../../packages/core/src/blocks/roadmap-vote.ts',
  '../../packages/core/src/blocks/music-discover.ts',
  '../../packages/core/src/blocks/video-course.ts',
  '../../packages/core/src/blocks/photo-grid.ts',
  '../../packages/core/src/blocks/sign-contract.ts',
  '../../packages/core/src/blocks/feedback-form.ts',
  '../../packages/core/src/blocks/app-launcher.ts',
  '../../packages/core/src/blocks/docs-navigator.ts',
  '../../packages/core/src/blocks/features-limelight.ts',
  '../../packages/core/src/blocks/hero-typewriter.ts',
  '../../packages/core/src/blocks/project-team.ts',
  '../../packages/core/src/blocks/pricing-dial.ts',
  '../../packages/core/src/blocks/release-checklist.ts',
  '../../packages/core/src/blocks/invoice-card.ts',
  '../../packages/core/src/blocks/support-chat.ts',
  '../../packages/core/src/blocks/activity-feed.ts',
  '../../registry/revenue-mix/revenue-mix.spec.mjs',
  '../../registry/team-skills/team-skills.spec.mjs',
  '../../registry/deals-pipeline/deals-pipeline.spec.mjs',
  '../../registry/activity-rings/activity-rings.spec.mjs',
  '../../registry/sales-leaderboard/sales-leaderboard.spec.mjs',
  '../../registry/orders-table/orders-table.spec.mjs',
  '../../registry/budget-planner/budget-planner.spec.mjs',
  '../../registry/focus-session/focus-session.spec.mjs',
  '../../registry/habit-tracker/habit-tracker.spec.mjs',
  '../../registry/launch-countdown/launch-countdown.spec.mjs',
  '../../registry/shortcuts-panel/shortcuts-panel.spec.mjs',
  '../../registry/api-explorer/api-explorer.spec.mjs',
  '../../registry/site-preview/site-preview.spec.mjs',
  '../../registry/integration-hub/integration-hub.spec.mjs',
  '../../registry/roadmap-vote/roadmap-vote.spec.mjs',
  '../../registry/music-discover/music-discover.spec.mjs',
  '../../registry/video-course/video-course.spec.mjs',
  '../../registry/photo-grid/photo-grid.spec.mjs',
  '../../registry/sign-contract/sign-contract.spec.mjs',
  '../../registry/feedback-form/feedback-form.spec.mjs',
  '../../registry/app-launcher/app-launcher.spec.mjs',
  '../../registry/docs-navigator/docs-navigator.spec.mjs',
  '../../registry/features-limelight/features-limelight.spec.mjs',
  '../../registry/hero-typewriter/hero-typewriter.spec.mjs',
  '../../registry/project-team/project-team.spec.mjs',
  '../../registry/pricing-dial/pricing-dial.spec.mjs',
  '../../registry/release-checklist/release-checklist.spec.mjs',
  '../../registry/invoice-card/invoice-card.spec.mjs',
  '../../registry/support-chat/support-chat.spec.mjs',
  '../../registry/activity-feed/activity-feed.spec.mjs',
  '../../packages/theme/src/blocks-5.css',
  '../../registry/_block-parts.mjs',
])

const BLOCKS = ['revenue-mix', 'team-skills', 'deals-pipeline', 'activity-rings', 'sales-leaderboard', 'orders-table', 'budget-planner', 'focus-session', 'habit-tracker', 'launch-countdown', 'shortcuts-panel', 'api-explorer', 'site-preview', 'integration-hub', 'roadmap-vote', 'music-discover', 'video-course', 'photo-grid', 'sign-contract', 'feedback-form', 'app-launcher', 'docs-navigator', 'features-limelight', 'hero-typewriter', 'project-team', 'pricing-dial', 'release-checklist', 'invoice-card', 'support-chat', 'activity-feed']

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
    const i = await p.$$eval(`${scope} button`, (l, t) => l.findIndex((e) => e.textContent.includes(t)), text)
    assert.ok(i >= 0, `no button "${text}" in ${scope}`)
    await tap(`${scope} button`, i)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  const textOf = (sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim())
  return { p, visit, tap, tapText, count, attr, textOf }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: dashboards, tools and productivity`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    for (const c of BLOCKS) {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      assert.ok(await count(`#${c} [data-block] [data-slot]`) > 3, `${c} renders its parts`)
    }

    await visit('revenue-mix')
    await tapText('#revenue-mix [data-slot=pill-tabs]', 'By region')
    await wait(500)
    assert.match(await textOf('#revenue-mix [data-slot=pie-chart]'), /Europe/, 'the pie shows regions')

    await visit('team-skills')
    await tapText('#team-skills [data-slot=team-skills-people]', 'Jonas')
    assert.match(await textOf('#team-skills [data-slot=block-panel-head]'), /Jonas Weber/, 'the radar is Jonas now')

    await visit('deals-pipeline')
    const fig = await textOf('#deals-pipeline [data-slot=block-figures]')
    await p.select('#deals-pipeline select', 'Maya Chen')
    await wait(400)
    assert.notEqual(await textOf('#deals-pipeline [data-slot=block-figures]'), fig, 'the owner filter narrows the figures')

    await visit('activity-rings')
    await tapText('#activity-rings [data-slot=pill-tabs]', 'Mon')
    await wait(400)
    assert.match(await textOf('#activity-rings [data-slot=activity-rings-trends]'), /420 \/ 600/, 'Monday’s numbers')

    await visit('sales-leaderboard')
    await tapText('#sales-leaderboard [data-slot=pill-tabs]', 'Q4')
    await wait(400)
    assert.match(await textOf('#sales-leaderboard [data-slot=sales-leaderboard-list] li'), /Priya/, 'Priya leads Q4')

    await visit('orders-table')
    await tapText('#orders-table [data-slot=orders-table-bar] ul', 'Pending')
    assert.match(await textOf('#orders-table [data-block] > [data-slot=block-note]'), /^2 of 10/, 'two pending orders')

    await visit('budget-planner')
    const money = await textOf('#budget-planner [data-panel=result] [data-slot=block-figures]')
    await tap('#budget-planner [data-slot=ratio-slider-handle]')
    await p.keyboard.press('ArrowLeft')
    await wait(300)
    assert.notEqual(await textOf('#budget-planner [data-panel=result] [data-slot=block-figures]'), money, 'the split moves the money')

    await visit('focus-session')
    await tap('#focus-session [data-slot=todo-check-box]', 1)
    assert.match(await textOf('#focus-session [data-slot=focus-session-progress]'), /2 of 4/, 'a ticked task counts')

    await visit('habit-tracker')
    const sum = await textOf('#habit-tracker [data-slot=habit-tracker-ring] > b')
    await tap('#habit-tracker [data-slot=habit-tracker-days] button', 2)
    await wait(300)
    assert.notEqual(await textOf('#habit-tracker [data-slot=habit-tracker-ring] > b'), sum, 'ticking a day counts')

    await visit('launch-countdown')
    await tap('#launch-countdown input[type=email]')
    await p.keyboard.type('ada@northwind.io')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.match(await textOf('#launch-countdown [data-slot=launch-countdown-thanks]'), /on the list/)

    await visit('shortcuts-panel')
    await tapText('#shortcuts-panel [data-slot=toggle-group]', 'Windows')
    assert.match(await textOf('#shortcuts-panel [data-slot=shortcut-list]'), /Ctrl/, 'Windows keys')

    await visit('pricing-dial')
    await tapText('#pricing-dial [data-slot=toggle-group]', 'Yearly')
    assert.match(await textOf('#pricing-dial [data-slot=pricing-dial-price]'), /billed yearly/)

    await visit('release-checklist')
    for (const i of [1, 2, 3]) await tap('#release-checklist [data-slot=todo-check-box]', i)
    await tapText('#release-checklist [data-slot=release-checklist-card]', 'Release')
    assert.match(await textOf('#release-checklist [data-slot=release-checklist-card] > [data-slot=button]'), /Released/, 'every check done, released')

    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: developer, media, forms and app blocks`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    await visit('api-explorer')
    await tapText('#api-explorer [data-slot=api-explorer-bar]', 'Send')
    await wait(1000)
    assert.equal(await count('#api-explorer [data-slot=json-viewer]'), 1, 'the response shows')

    await visit('site-preview')
    await tap('#site-preview [data-slot=browser-tabs-tab]', 1)
    await wait(400)
    assert.match(await textOf('#site-preview [data-slot=site-preview-page] h3'), /Pricing/)

    await visit('integration-hub')
    await tap('#integration-hub [data-slot=integration-hub-switch]', 2)
    assert.match(await textOf('#integration-hub [data-panel=flow] [data-slot=block-note]'), /3 connected/)

    await visit('music-discover')
    await tapText('#music-discover [data-slot=swipe-deck-actions]', 'Like')
    await wait(700)
    assert.ok(await count('#music-discover [data-slot=pin-list] li') >= 1, 'a liked album is kept')

    await visit('video-course')
    await tapText('#video-course [data-slot=video-course-main]', 'Mark complete')
    assert.match(await textOf('#video-course [data-slot=video-course-progress]'), /3 of 6/)

    await visit('photo-grid')
    await tap('#photo-grid [data-slot=lightbox-tile]', 1)
    await wait(600)
    assert.match(await textOf('#photo-grid [data-slot=photo-grid-rest] > [data-slot=block-note]'), /Viewing/, 'the photo opens')
    await p.keyboard.press('Escape')
    await wait(400)

    await visit('sign-contract')
    const pad = await p.$eval('#sign-contract [data-slot=signature-pad-canvas]', (e) => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height] })
    await p.mouse.move(pad[0] + 30, pad[1] + pad[3] / 2)
    await p.mouse.down()
    for (let i = 1; i <= 10; i++) { await p.mouse.move(pad[0] + 30 + i * 18, pad[1] + pad[3] / 2 + Math.sin(i) * 14); await wait(16) }
    await p.mouse.up()
    await wait(300)
    await tapText('#sign-contract [data-slot=block-actions]', 'Sign')
    assert.match(await textOf('#sign-contract [data-slot=status]'), /Signed by/, 'signed')

    await visit('feedback-form')
    await tap('#feedback-form [data-part=feedback-form-moods] [role=radio]', 4)
    await tapText('#feedback-form [data-slot=toggle-group]', 'Docs')
    await tapText('#feedback-form form', 'Send feedback')
    assert.equal(await count('#feedback-form [data-slot=feedback-form-thanks]'), 1, 'thanks')

    await visit('app-launcher')
    await tap('#app-launcher [data-slot=dock-item]', 2)
    await wait(500)
    assert.equal(await count('#app-launcher [data-slot=app-launcher-window]'), 1, 'the app opens')

    await visit('docs-navigator')
    await tapText('#docs-navigator [data-slot=sidebar]', 'Theming')
    await wait(300)
    assert.match(await textOf('#docs-navigator [data-slot=docs-navigator-page] h3'), /Theming/)

    await visit('features-limelight')
    await tap('#features-limelight [data-slot=limelight-nav-tab]', 1)
    await wait(300)
    assert.match(await textOf('#features-limelight [data-slot=features-limelight-card] h3'), /Find anything/)

    await visit('invoice-card')
    await tapText('#invoice-card [data-slot=invoice-card-sheet] footer', 'Mark paid')
    assert.match(await textOf('#invoice-card [data-slot=status]'), /Paid/)

    await visit('support-chat')
    const bubbles = await count('#support-chat [data-slot=chat-bubble]')
    await tap('#support-chat [data-slot=support-chat-quick] button', 0)
    await wait(1500)
    assert.equal(await count('#support-chat [data-slot=chat-bubble]'), bubbles + 2, 'the quick reply and its answer')

    await visit('activity-feed')
    await wait(800)
    assert.equal(await count('#activity-feed [data-slot=activity-feed-card] > ul > li'), 3, 'the first page loads')
    await tapText('#activity-feed [data-slot=activity-feed-card]', 'Load more')
    await wait(1300)
    assert.equal(await count('#activity-feed [data-slot=activity-feed-card] > ul > li'), 6, 'Load more brings the next page')

    assert.deepEqual(b.errors, [])
  })
}
