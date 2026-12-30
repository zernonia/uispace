// The fourth set of UI components, driven with a real mouse and keyboard in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, keyboardPopup } from './shared.mjs'

// Entry animations still running under a selector (one that restarts shows up here).
const replaying = (sel, name) => b.page.evaluate((sel, name) => document.querySelector(sel).getAnimations({ subtree: true }).filter((a) => a.animationName === name && a.playState === 'running').length, sel, name)

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/agenda.ts',
  '../../packages/core/src/components/ratio-slider.ts',
  '../../packages/core/src/components/blossom-picker.ts',
  '../../packages/core/src/components/api-key.ts',
  '../../packages/core/src/components/browser-tabs.ts',
  '../../packages/core/src/components/color-palette.ts',
  '../../packages/core/src/components/comment-thread.ts',
  '../../packages/core/src/components/commit-list.ts',
  '../../packages/core/src/components/deploy-pipeline.ts',
  '../../packages/core/src/components/diff-viewer.ts',
  '../../packages/core/src/components/event-ticket.ts',
  '../../packages/core/src/components/file-upload.ts',
  '../../packages/core/src/components/invite-form.ts',
  '../../packages/core/src/components/json-viewer.ts',
  '../../packages/core/src/components/live-cursors.ts',
  '../../packages/core/src/components/log-viewer.ts',
  '../../packages/core/src/components/member-list.ts',
  '../../packages/core/src/components/notification-bell.ts',
  '../../packages/core/src/components/notification-list.ts',
  '../../packages/core/src/components/onboarding-checklist.ts',
  '../../packages/core/src/components/order-summary.ts',
  '../../packages/core/src/components/password-strength.ts',
  '../../packages/core/src/components/product-card.ts',
  '../../packages/core/src/components/rating-summary.ts',
  '../../packages/core/src/components/reaction-bar.ts',
  '../../packages/core/src/components/emoji-picker.ts',
  '../../packages/core/src/components/settings-list.ts',
  '../../packages/core/src/components/shortcut-list.ts',
  '../../packages/core/src/components/stat-card.ts',
  '../../packages/core/src/components/uptime-bars.ts',
  '../../packages/core/src/components/usage-meter.ts',
  '../../packages/core/src/components/video-player.ts',
  '../../packages/core/src/components/weather-card.ts',
  '../../packages/core/src/define.ts',
  '../../packages/theme/src/ui-4.css',
  '../../registry/agenda/agenda.spec.mjs',
  '../../registry/api-key/api-key.spec.mjs',
  '../../registry/browser-tabs/browser-tabs.spec.mjs',
  '../../registry/color-palette/color-palette.spec.mjs',
  '../../registry/comment-thread/comment-thread.spec.mjs',
  '../../registry/commit-list/commit-list.spec.mjs',
  '../../registry/deploy-pipeline/deploy-pipeline.spec.mjs',
  '../../registry/diff-viewer/diff-viewer.spec.mjs',
  '../../registry/event-ticket/event-ticket.spec.mjs',
  '../../registry/file-upload/file-upload.spec.mjs',
  '../../registry/invite-form/invite-form.spec.mjs',
  '../../registry/json-viewer/json-viewer.spec.mjs',
  '../../registry/live-cursors/live-cursors.spec.mjs',
  '../../registry/log-viewer/log-viewer.spec.mjs',
  '../../registry/member-list/member-list.spec.mjs',
  '../../registry/notification-bell/notification-bell.spec.mjs',
  '../../registry/notification-list/notification-list.spec.mjs',
  '../../registry/onboarding-checklist/onboarding-checklist.spec.mjs',
  '../../registry/order-summary/order-summary.spec.mjs',
  '../../registry/password-strength/password-strength.spec.mjs',
  '../../registry/product-card/product-card.spec.mjs',
  '../../registry/rating-summary/rating-summary.spec.mjs',
  '../../registry/reaction-bar/reaction-bar.spec.mjs',
  '../../registry/emoji-picker/emoji-picker.spec.mjs',
  '../../registry/ratio-slider/ratio-slider.spec.mjs',
  '../../registry/blossom-picker/blossom-picker.spec.mjs',
  '../../registry/settings-list/settings-list.spec.mjs',
  '../../registry/shortcut-list/shortcut-list.spec.mjs',
  '../../registry/stat-card/stat-card.spec.mjs',
  '../../registry/uptime-bars/uptime-bars.spec.mjs',
  '../../registry/usage-meter/usage-meter.spec.mjs',
  '../../registry/video-player/video-player.spec.mjs',
  '../../registry/weather-card/weather-card.spec.mjs',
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
  test(`${fw}: inbox, social and dev-tool components`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    await visit('notification-list')
    const unread = await count('#notification-list [data-slot=notification-list-item][data-unread]')
    assert.ok(unread > 0, 'some notifications start unread')
    const items = await count('#notification-list [data-slot=notification-list-item]')
    await tap('#notification-list [data-slot=notification-list-dismiss]')
    await wait(600)
    assert.equal(await count('#notification-list [data-slot=notification-list-item]'), items - 1, 'dismiss removes one')
    await tap('#notification-list [data-slot=notification-list-read-all]')
    await wait(600)
    assert.equal(await count('#notification-list [data-slot=notification-list-item][data-unread]'), 0, 'mark all read clears the dots')

    await visit('comment-thread')
    await tap('#comment-thread [data-slot=comment-thread-like]')
    assert.equal(await attr('#comment-thread [data-slot=comment-thread-like]', 'aria-pressed'), 'true')

    await visit('rating-summary')
    await tap('#rating-summary [data-slot=rating-summary-row]')
    assert.equal(await attr('#rating-summary [data-slot=rating-summary-row]', 'aria-pressed'), 'true')

    await visit('stat-card')
    assert.ok((await textOf('#stat-card [data-slot=stat-card-value]')).length > 0)

    await visit('shortcut-list')
    await tap('#shortcut-list [data-slot=shortcut-list-search]')
    await p.keyboard.type('zzzz')
    await wait(400)
    assert.equal(await count('#shortcut-list [data-slot=shortcut-list-item]'), 0, 'typing filters the shortcuts')

    await visit('agenda')
    await tap('#agenda [data-slot=agenda-event]', 1)
    assert.equal(await attr('#agenda [data-slot=agenda-event]', 'aria-pressed', 1), 'true')

    await visit('weather-card')
    const c = await textOf('#weather-card [data-slot=weather-card-temp]')
    await tapText('#weather-card', '°F')
    assert.notEqual(await textOf('#weather-card [data-slot=weather-card-temp]'), c, '°F changes the temperature')

    await visit('password-strength')
    await tap('#password-strength [data-slot=password-strength-input]')
    await p.keyboard.type('Tr0ub4dor&3-horse')
    await wait(400)
    assert.match(await textOf('#password-strength [data-slot=password-strength-word]'), /strong/i)
    await tap('#password-strength [data-slot=password-strength-reveal]')
    assert.equal(await attr('#password-strength [data-slot=password-strength-input]', 'type'), 'text')

    await visit('reaction-bar')
    const was = await attr('#reaction-bar [data-slot=reaction-bar-pill]', 'aria-pressed')
    await tap('#reaction-bar [data-slot=reaction-bar-pill]')
    assert.notEqual(await attr('#reaction-bar [data-slot=reaction-bar-pill]', 'aria-pressed'), was)
    // The picker is UI SDK's popover: Enter opens it with focus inside, Escape closes it and puts
    // focus back on the + button, and picking a reaction closes it.
    const more = '#reaction-bar [data-part=reaction-bar-more]'
    await p.focus(more)
    await p.keyboard.press('Enter')
    await wait(400)
    assert.equal(await attr(more, 'aria-expanded'), 'true', 'Enter opens the picker')
    assert.ok(await p.$eval('#reaction-bar [data-part=reaction-bar-picker]', (el) => el.contains(document.activeElement)), 'focus moves into the picker')
    // Moving focus must not replay the emoji's pop-in (it is not on the focused button).
    await wait(400)
    await p.keyboard.press('Tab')
    await wait(60)
    assert.equal(await replaying('#reaction-bar [data-part=reaction-bar-picker]', 'us-pop-in'), 0, 'moving focus does not pop the emoji in again')
    await p.keyboard.press('Escape')
    await wait(400)
    assert.equal(await attr(more, 'aria-expanded'), 'false', 'Escape closes it')
    assert.ok(await p.$eval(more, (el) => el === document.activeElement), 'focus returns to the + button')
    await tap(more)
    await wait(400)
    const pills = (await p.$$('#reaction-bar [data-slot=reaction-bar-pill]')).length
    await tap('#reaction-bar [data-part=reaction-bar-picker] button', 0)
    await wait(400)
    assert.equal(await attr(more, 'aria-expanded'), 'false', 'picking closes it')
    assert.equal((await p.$$('#reaction-bar [data-slot=reaction-bar-pill]')).length, pills + 1, 'the picked reaction is added')

    await visit('emoji-picker')
    const E = '#emoji-picker [data-slot=emoji-picker'
    // A tab jumps to its category and becomes the current one.
    await tap(`${E}-tab]`, 3)
    await wait(700)
    assert.equal(await attr(`${E}-tab]`, 'aria-current', 3), 'true', 'the tapped tab is current')
    // Search filters by name.
    await tap(`${E}-search]`)
    await p.keyboard.type('cat')
    await wait(300)
    const found = await p.$$eval(`${E}-emoji]`, (l) => l.map((e) => e.getAttribute('aria-label')))
    assert.ok(found.length > 0 && found.every((n) => n.includes('cat')), `search shows only matches (${found.join(', ')})`)
    // Arrow keys move the highlight; Enter picks.
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.equal(await p.$eval(`${E}-emoji][data-active]`, (e) => e === document.activeElement), true, 'focus follows the highlight')
    // Hovering previews; picking puts it in Recent.
    await tap(`${E}-search]`)
    await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control')
    await p.keyboard.press('Backspace')
    await wait(300)
    const pick = await attr(`${E}-emoji]`, 'aria-label', 5)
    await tap(`${E}-emoji]`, 5)
    assert.equal(await textOf(`${E}-preview-name]`), pick, 'the preview names the emoji under the pointer')
    assert.equal(await count('#emoji-picker [data-section=recent]'), 1, 'a pick shows Recent')

    await visit('diff-viewer')
    await tapText('#diff-viewer', 'Split')
    assert.equal(await count('#diff-viewer [data-slot=diff-viewer-modes] [aria-pressed=true]'), 1)

    await visit('json-viewer')
    const J = '#json-viewer [data-part=json-viewer-row]'
    const rows = await count(J)
    assert.equal(await count('#json-viewer [role=tree] > [role=treeitem]'), rows, 'every row is a tree item, flat in the tree')
    assert.ok(await count('#json-viewer [data-part=json-viewer-close][aria-hidden=true]') > 0, 'closing brackets are drawn, hidden from assistive tech')
    await tap('#json-viewer [data-part=json-viewer-toggle]', 1)
    const folded = await count(J)
    assert.ok(folded < rows, 'the caret folds a branch')
    // The keyboard: the tree's roving focus, Right unfolds, Left folds.
    await tap('#json-viewer [role=treeitem] [data-part=json-viewer-key]', 0)
    const focused = () => p.evaluate(() => document.activeElement?.closest('[role=treeitem]')?.textContent.trim().slice(0, 24) ?? '')
    const first = await focused()
    await wait(500)
    await p.keyboard.press('ArrowDown')
    assert.notEqual(await focused(), first, 'Down moves to the next item')
    await wait(60)
    assert.equal(await replaying('#json-viewer', 'us-fade'), 0, 'moving focus does not fade rows in again')
    const branch = await p.$$eval('#json-viewer [role=treeitem][aria-expanded=false]', (l) => l.length)
    assert.ok(branch > 0, 'a folded branch is aria-expanded=false')
    await p.$eval('#json-viewer [role=treeitem][aria-expanded=false]', (e) => e.focus())
    await p.keyboard.press('ArrowRight')
    await wait(300)
    assert.ok(await count(J) > folded, 'Right unfolds the focused branch')
    await p.keyboard.press('ArrowLeft')
    await wait(300)
    assert.equal(await count(J), folded, 'Left folds it again')

    await visit('log-viewer')
    const lines = await count('#log-viewer [data-slot=log-viewer-line]')
    await tap('#log-viewer [data-slot=log-viewer-levels] button', 3)
    await wait(300)
    assert.ok(await count('#log-viewer [data-slot=log-viewer-line]') < lines, 'the level filter hides lines')

    await visit('api-key')
    await tap('#api-key [data-slot=api-key-reveal]')
    assert.equal(await attr('#api-key [data-slot=api-key-reveal]', 'aria-pressed'), 'true')
    // Rolling asks for a new key, and settles on the one the app hands back.
    const key = await textOf('#api-key [data-slot=api-key-value]')
    await tap('#api-key [data-slot=api-key-rotate]')
    await wait(1400)
    assert.equal(await attr('#api-key [data-slot=api-key]', 'data-rolling'), null)
    const rolled = await textOf('#api-key [data-slot=api-key-value]')
    assert.notEqual(rolled, key)
    assert.match(rolled, /^sk_live_[a-z0-9]{25}$/)

    await visit('member-list')
    const role = await attr('#member-list [data-slot=member-list-role]', 'aria-label', 1)
    await tap('#member-list [data-slot=member-list-role]', 1)
    assert.notEqual(await attr('#member-list [data-slot=member-list-role]', 'aria-label', 1), role, 'the badge cycles the role')

    await visit('invite-form')
    await tap('#invite-form [data-slot=invite-form-input]')
    await p.keyboard.type('maya@tally.studio,')
    await wait(300)
    assert.equal(await count('#invite-form [data-slot=invite-form-chip]'), 1, 'a comma makes a chip')

    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: commerce, settings and team components`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, tapText, count, attr, textOf } = kit(fw)

    await visit('order-summary')
    const total = await textOf('#order-summary [data-slot=order-summary-total] dd')
    await tap('#order-summary [data-slot=order-summary-qty] button', 1)
    await wait(600)
    assert.notEqual(await textOf('#order-summary [data-slot=order-summary-total] dd'), total, 'more of a line changes the total')

    await visit('product-card')
    await tap('#product-card [data-slot=product-card-add]')
    assert.equal(await attr('#product-card [data-part=product-card-sizes]', 'data-warn'), '', 'adding without a size warns')
    await tap('#product-card [data-part=product-card-sizes] [role=radio]', 2)
    await tap('#product-card [data-slot=product-card-add]')
    assert.equal(await attr('#product-card [data-slot=product-card-add]', 'data-added'), '')
    await tap('#product-card [data-slot=product-card-save]')
    assert.equal(await attr('#product-card [data-slot=product-card-save]', 'aria-pressed'), 'true')

    await visit('notification-bell')
    await keyboardPopup('#notification-bell [data-part=notification-bell-button]', '#notification-bell [data-part=notification-bell-panel]', 'notification bell')
    await tap('#notification-bell [data-part=notification-bell-button]')
    await wait(400)
    assert.equal(await attr('#notification-bell [data-part=notification-bell-button]', 'aria-expanded'), 'true', 'the bell opens its list')
    assert.ok(await count('#notification-bell [data-part=notification-bell-panel] li') > 0, 'the list shows the latest')

    await visit('settings-list')
    const on = await attr('#settings-list [data-slot=settings-list-switch]', 'aria-checked')
    await tap('#settings-list [data-slot=settings-list-switch]')
    assert.notEqual(await attr('#settings-list [data-slot=settings-list-switch]', 'aria-checked'), on)
    assert.equal(await count('#settings-list [data-slot=settings-list-saved]'), 1, 'a change says Saved')
    // One event a change: the inner radio's own `change` stays inside the component.
    await b.page.evaluate(() => { const log = document.querySelector('#log'); window.logged = []; new MutationObserver(() => window.logged.push(log.textContent)).observe(log, { childList: true, subtree: true, characterData: true }) })
    await tap('#settings-list [role=radio]')
    assert.deepEqual(await b.page.evaluate(() => window.logged), ['theme → Light'])

    await visit('uptime-bars')
    assert.equal(await count('#uptime-bars [data-slot=uptime-bars-day]'), 135)

    await visit('commit-list')
    await tap('#commit-list [data-slot=commit-list-more]')
    assert.equal(await count('#commit-list [data-slot=commit-list-body]'), 1, 'the message body unfolds')

    await visit('deploy-pipeline')
    await tap('#deploy-pipeline [data-slot=deploy-pipeline-head] [data-slot=button]')
    await wait(400)
    assert.equal(await attr('#deploy-pipeline [data-slot=deploy-pipeline]', 'data-running'), '', 'deploying runs the stages')

    await visit('event-ticket')
    await tap('#event-ticket [data-slot=event-ticket] > [data-slot=button]')
    assert.equal(await attr('#event-ticket [data-slot=event-ticket]', 'data-torn'), '')

    await visit('live-cursors')
    assert.equal(await count('#live-cursors [data-slot=live-cursors-peer]'), 3)

    await visit('browser-tabs')
    const tabs = await count('#browser-tabs [data-slot=browser-tabs-tab]')
    await tap('#browser-tabs [data-slot=browser-tabs-tab] [role=tab]', 1)
    assert.equal(await attr('#browser-tabs [data-slot=browser-tabs-tab]', 'data-active', 1), '')
    await tap('#browser-tabs [data-slot=browser-tabs-new]')
    assert.equal(await count('#browser-tabs [data-slot=browser-tabs-tab]'), tabs + 1, 'the plus opens a tab')

    await visit('usage-meter')
    assert.ok(await count('#usage-meter [data-slot=usage-meter-item]') >= 3)

    await visit('onboarding-checklist')
    const ring = await attr('#onboarding-checklist [data-slot=onboarding-checklist-ring]', 'style')
    await tap('#onboarding-checklist [data-slot=onboarding-checklist-detail] [data-slot=button]')
    await wait(400)
    assert.notEqual(await attr('#onboarding-checklist [data-slot=onboarding-checklist-ring]', 'style'), ring, 'finishing a task fills the ring')

    await visit('ratio-slider')
    const R = '#ratio-slider [data-slot=ratio-slider'
    const bar = await p.$eval(`${R}-bar]`, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
    // Grab the divider and drag it to about a third of the way along.
    const from = bar.x + bar.w * 0.6
    await p.mouse.move(from, bar.y + bar.h / 2)
    await p.mouse.down()
    for (let i = 1; i <= 8; i++) { await p.mouse.move(from - (bar.w * 0.25 * i) / 8, bar.y + bar.h / 2); await wait(16) }
    await p.mouse.up()
    await wait(500)
    assert.ok(Math.abs(Number(await attr(`${R}-handle]`, 'aria-valuenow')) - 35) <= 2, 'dragging moves the split')
    // Narrow enough that the left label steps off the bar.
    assert.equal(await attr('#ratio-slider [data-slot=ratio-slider]', 'data-compact-left'), null, 'a third still fits its label')
    await p.mouse.click(bar.x + bar.w * 0.06, bar.y + bar.h / 2)
    await wait(600)
    assert.equal(await attr('#ratio-slider [data-slot=ratio-slider]', 'data-compact-left'), '', 'a narrow side moves its label off the bar')
    // Keys step it.
    const was = Number(await attr(`${R}-handle]`, 'aria-valuenow'))
    assert.equal(await p.$eval(`${R}-handle]`, (e) => e === document.activeElement), true, 'pressing the bar focuses the divider')
    await p.keyboard.press('ArrowRight')
    await p.keyboard.press('ArrowRight')
    await wait(200)
    assert.equal(Number(await attr(`${R}-handle]`, 'aria-valuenow')), was + 2, 'arrow keys step the ratio')

    await visit('blossom-picker')
    const B = '#blossom-picker [data-slot=blossom-picker'
    await wait(600)
    // A petal picks its colour; the centre takes it.
    const hex = await textOf(`${B}-value] b`)
    // Petals overlap, so click a point of petal 14 that is on top.
    const spot = await p.$$eval(`${B}-petal]`, (l, i) => {
      const e = l[i]
      const r = e.getBoundingClientRect()
      for (let dy = -r.height / 2.5; dy <= r.height / 2.5; dy += 4) {
        for (let dx = -r.width / 2.5; dx <= r.width / 2.5; dx += 4) {
          const x = r.x + r.width / 2 + dx, y = r.y + r.height / 2 + dy
          if (document.elementFromPoint(x, y) === e) return [x, y]
        }
      }
      return null
    }, 14)
    assert.ok(spot, 'petal 14 shows somewhere')
    await p.mouse.click(...spot)
    await wait(350)
    assert.equal(await attr(`${B}-petal]`, 'aria-checked', 14), 'true', 'the tapped petal is picked')
    assert.notEqual(await textOf(`${B}-value] b`), hex, 'the colour changes')
    // Arrow keys move around the flower.
    await p.keyboard.press('ArrowRight')
    await wait(200)
    assert.equal(await attr(`${B}-petal]`, 'aria-checked', 15), 'true', 'ArrowRight picks the next petal')
    // Drag the arc's thumb up: lighter.
    const t = await p.$eval(`${B}-thumb]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.move(...t)
    await p.mouse.down()
    for (let i = 1; i <= 8; i++) { await p.mouse.move(t[0] - i * 4, t[1] - i * 12); await wait(16) }
    await p.mouse.up()
    await wait(300)
    assert.ok(Number(await attr(`${B}-thumb]`, 'aria-valuenow')) < 35, 'dragging the arc up shades lighter')
    // The centre folds the petals away and opens them again.
    await tap(`${B}-center]`)
    await wait(600)
    assert.equal(await attr(`${B}-center]`, 'aria-expanded'), 'false', 'the centre closes the blossom')
    assert.ok(await p.$eval(`${B}-petal]`, (e) => e.getBoundingClientRect().width) < 10, 'the petals fold into the centre')
    assert.equal(await p.$eval(`${B}-arc]`, (e) => getComputedStyle(e).opacity), '0', 'the arc goes too: only the centre is left')
    await tap(`${B}-center]`)
    await wait(1100)
    assert.equal(await attr(`${B}-center]`, 'aria-expanded'), 'true', 'and opens it again')
    assert.ok(await p.$eval(`${B}-petal]`, (e) => e.getBoundingClientRect().width) > 40, 'the petals bloom back out')

    await visit('video-player')
    await tap('#video-player [data-slot=video-player-mute]')
    assert.equal(await attr('#video-player [data-slot=video-player-mute]', 'aria-pressed'), 'true')

    assert.deepEqual(b.errors, [])
  })
}
