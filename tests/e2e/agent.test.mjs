// The agent bridge (@uispace/core/agent) in all six frameworks: uispace's own components show
// up beside UI SDK's primitives, an agent reads their state and calls their actions by name,
// presses their buttons and fills their fields, the three marks hold (confirm, secret, hidden),
// and the same tools register with WebMCP.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, lastLog } from './shared.mjs'

import.meta.glob([
  '../../packages/core/src/agent.ts',
  '../../packages/core/src/define.ts',
  '../../packages/core/src/components/rating-summary.ts',
  '../../packages/core/src/components/invite-form.ts',
  '../../packages/core/src/components/member-list.ts',
  '../../registry/rating-summary/rating-summary.spec.mjs',
  '../../registry/invite-form/invite-form.spec.mjs',
  '../../registry/member-list/member-list.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: an agent finds uispace components, reads them and operates them by name`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    await b.page.goto(b.url(`components.html?fw=${fw}&agent&c=rating-summary,invite-form,member-list,switch`))
    await b.page.waitForSelector('body[data-ready]')
    await wait(400)
    const snapshot = () => b.page.evaluate(() => window.__agent.snapshot())
    const act = (steps) => b.page.evaluate((steps) => window.__agent.act({ steps }), steps)
    const one = async (name) => (await snapshot()).find((c) => c.component === name)

    // Found, named, with state and the actions its spec offers (and what each does).
    const list = await snapshot()
    const rating = list.find((c) => c.component === 'rating-summary')
    assert.ok(rating, `rating-summary is in the snapshot: ${list.map((c) => c.component).join(', ')}`)
    assert.match(rating.ref, /^u\d+$/)
    assert.ok(rating.actions.includes('filter') && rating.actions.includes('press'), rating.actions.join(','))
    assert.ok(!rating.actions.includes('setCounts'), 'prop setters stay the framework’s')
    assert.match(rating.about.filter, /stars/)
    assert.equal(rating.state.rows.length, 5)
    assert.ok(rating.buttons.some((x) => /5 star/.test(x)))
    // UI SDK's own primitives are in the same list (where the page shares one copy of its core).
    if (fw === 'react') assert.ok(list.some((c) => /^c\d+$/.test(c.ref)), 'a UI SDK primitive is listed too')

    // An action by name: the component changes, and the app hears its event as from a person.
    let r = await act([{ ref: rating.ref, action: 'filter', args: [5] }])
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.equal(r.values[rating.ref].rows[0].on, true)
    assert.equal(await b.page.$eval('#rating-summary [data-slot=rating-summary-row]', (e) => e.getAttribute('aria-pressed')), 'true')
    assert.match(await lastLog(), /5-star/)

    // A button by its text.
    r = await act([{ ref: rating.ref, action: 'press', args: ['4 star'] }])
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.equal((await one('rating-summary')).state.rows[1].on, true)
    // A name nothing has: the step fails and says what there is.
    r = await act([{ ref: rating.ref, action: 'press', args: ['Nope'] }])
    assert.equal(r.ok, false)
    assert.match(r.error.message, /5 star/)
    // An action it doesn't take.
    r = await act([{ ref: rating.ref, action: 'destroy' }])
    assert.equal(r.ok, false)
    assert.match(r.error.message, /doesn't take/)

    // A field by its label, then an action, in one call; by the component's label, not its ref.
    const invite = await one('invite-form')
    assert.ok(invite.actions.includes('add') && invite.actions.includes('fill'), invite.actions.join(','))
    r = await act([{ ref: invite.ref, action: 'add', args: ['ada@example.com'] }])
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.match(JSON.stringify((await one('invite-form')).state), /ada@example\.com/)

    // An action the spec says a person approves (`agent.confirm`): calling the controller is no
    // way round it, and the snapshot says so where it describes the action.
    assert.match((await one('invite-form')).about.send, /A person must approve it/)
    await b.page.evaluate(() => { window.__allow = false })
    r = await act([{ ref: invite.ref, action: 'send' }])
    assert.equal(r.ok, false)
    assert.match(r.error.message, /Needs a person: Send the invitations/)
    assert.match(JSON.stringify((await one('invite-form')).state), /ada@example\.com/)
    await b.page.evaluate(() => { window.__allow = true })

    // Marked for a person: refused until `allow` says yes, and `allow` is told what it does.
    const members = await one('member-list')
    const before = members.state
    await b.page.$eval('#member-list [data-slot=member-list]', (e) => e.setAttribute('data-agent-confirm', 'Removes a member from the team'))
    assert.equal((await one('member-list')).confirm, 'Removes a member from the team')
    const id = JSON.stringify(before).match(/"id":"([^"]+)"/)[1]
    await b.page.evaluate(() => { window.__allow = false })
    r = await act([{ ref: members.ref, action: 'remove', args: [id] }])
    assert.equal(r.ok, false)
    assert.match(r.error.message, /Needs a person: Removes a member/)
    assert.deepEqual((await one('member-list')).state, before)
    await b.page.evaluate(() => { window.__allow = true })
    r = await act([{ ref: members.ref, action: 'remove', args: [id] }])
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.notDeepEqual((await one('member-list')).state, before)
    assert.equal((await b.page.evaluate(() => window.__asked.at(-1))).confirm, 'Removes a member from the team')

    // Secret: listed, never read. Hidden: not listed.
    await b.page.$eval('#invite-form [data-slot=invite-form]', (e) => e.setAttribute('data-agent-secret', ''))
    assert.equal((await one('invite-form')).state, '[redacted]')
    await b.page.$eval('#rating-summary [data-slot=rating-summary]', (e) => e.setAttribute('data-agent-hidden', ''))
    assert.equal(await one('rating-summary'), undefined)
    await b.page.$eval('#rating-summary [data-slot=rating-summary]', (e) => e.removeAttribute('data-agent-hidden'))

    // query finds by label, kind or button text.
    const q = await b.page.evaluate(() => window.__agent.query({ kind: 'member-list' }))
    assert.equal(q.length, 1)

    // WebMCP: the three tools, registered where the browser has it; `act` asks its own `allow`.
    const tools = await b.page.evaluate(async () => {
      const got = []
      document.modelContext = { registerTool: (tool) => { got.push(tool); return Promise.resolve() } }
      window.__mcp = got
      window.__mcpAllow = false
      window.__registerTools(window.__agent, { allow: () => window.__mcpAllow })
      return got.map((t) => ({ name: t.name, hints: t.annotations, schema: !!t.inputSchema }))
    })
    assert.deepEqual(tools.map((t) => t.name).sort(), ['act', 'query', 'snapshot'])
    assert.equal(tools.find((t) => t.name === 'act').hints.consequentialHint, true)
    assert.equal(tools.find((t) => t.name === 'snapshot').hints.readOnlyHint, true)
    const viaMcp = (name, input) => b.page.evaluate((name, input) => window.__mcp.find((t) => t.name === name).execute(input), name, input)
    assert.ok((await viaMcp('snapshot', {})).some((c) => c.component === 'rating-summary'))
    r = await viaMcp('act', { steps: [{ ref: rating.ref, action: 'filter', args: [3] }] })
    assert.equal(r.ok, false, 'the browser agent is refused until the page allows it')
    await b.page.evaluate(() => { window.__mcpAllow = true })
    r = await viaMcp('act', { steps: [{ ref: rating.ref, action: 'filter', args: [3] }] })
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.equal((await one('rating-summary')).state.rows[2].on, true)

    assert.deepEqual(b.errors, [])
  })
}
