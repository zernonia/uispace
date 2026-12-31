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
  '../../registry/{login-card,ticket-checkout,credit-card,api-key,settings-developer,settings-security,dashboard-orders,clip-timeline}/*.spec.mjs',
  '../../scripts/generate.mjs',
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
    // Nor is pressing its button, whether the button says so or (copied in before it did) not.
    const sent = async () => (await one('invite-form')).state.sent.length
    for (const marked of [true, false]) {
      if (!marked) await b.page.$eval('#invite-form [data-agent-confirm]', (e) => e.removeAttribute('data-agent-confirm'))
      r = await act([{ ref: invite.ref, action: 'press', args: ['Send invite'] }])
      assert.equal(r.ok, false, `pressing Send, marked: ${marked}`)
      assert.match(r.error.message, /Needs a person: Send the invitations/)
      assert.equal(await sent(), 0)
    }
    await b.page.evaluate(() => { window.__allow = true })
    r = await act([{ ref: invite.ref, action: 'press', args: ['Send invite'] }])
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.equal(await sent(), 1, 'sent once, when a person said yes')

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
    // Two calls at once: the page's own waits its turn, and doesn't take the browser agent's `allow` away.
    const both = await b.page.evaluate(async (ref) => {
      window.__mcp.length = 0
      const asked = []
      window.__registerTools(window.__agent, { allow: async (s) => { asked.push(s.args[0]); await new Promise((r) => setTimeout(r, 60)); return s.args[0] === 5 } })
      const slow = window.__mcp.find((t) => t.name === 'act').execute({ steps: [{ ref, action: 'filter', args: [5] }, { ref, action: 'filter', args: [2] }] })
      await new Promise((r) => setTimeout(r, 10))
      const own = await window.__agent.act({ steps: [{ ref, action: 'filter', args: [4] }] })
      return { slow: await slow, own, asked }
    }, rating.ref)
    assert.deepEqual([both.slow.ok, both.slow.error?.step, both.asked], [false, 1, [5, 2]], JSON.stringify(both.slow))
    assert.equal(both.own.ok, true, 'and the page’s own is not asked by it')

    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: an agent never reads a password, a card or a key`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&agent&c=login-card,ticket-checkout,api-key,settings-developer,settings-security`))
    await b.page.waitForSelector('body[data-ready]')
    await wait(400)
    const all = () => b.page.evaluate(() => JSON.stringify(window.__agent.snapshot()))
    const one = async (name) => JSON.parse(await all()).find((c) => c.component === name)
    const act = (steps) => b.page.evaluate((steps) => window.__agent.act({ steps }), steps)
    await b.page.type('#login-card input[name=password]', 'hunter2-secret')
    await b.page.type('#ticket-checkout input[name=number]', '4242424242424242')
    await b.page.type('#ticket-checkout input[name=expiry]', '1229')
    await b.page.type('#ticket-checkout input[name=cvc]', '987')
    // Shown to the person, by the agent itself: still not read.
    for (const [name, action] of [['login-card', 'toggleReveal'], ['api-key', 'reveal']]) {
      const r = await act([{ ref: (await one(name)).ref, action }])
      assert.equal(r.ok, true, JSON.stringify(r.error))
    }
    assert.equal(await b.page.$eval('#login-card input[name=password]', (e) => e.type), 'text')
    const text = await all()
    for (const secret of ['hunter2-secret', '4242 4242', '4242424242424242', '12/29', '987', 'sk_live_51Hq8Xk2', 'uv_live_8f2c1a9e', 'otpauth:']) assert.ok(!text.includes(secret), `${secret} is in the snapshot`)
    const pay = await one('ticket-checkout')
    assert.deepEqual([pay.state.number, pay.state.cvc, pay.fields.find((f) => f.label === 'CVC').value], ['[redacted]', '[redacted]', '[redacted]'])
    assert.ok(pay.state.event, 'the rest of it is read')
    // Its form is sent by a submit button, which asks too.
    await b.page.evaluate(() => { window.__allow = false })
    const r = await act([{ ref: pay.ref, action: 'press', args: [pay.buttons.find((x) => /^Pay/.test(x))] }])
    assert.match(r.error?.message ?? '', /Needs a person: Pay for the ticket/)
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: a yes counts only for what the person was shown`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    await b.page.goto(b.url(`components.html?fw=${fw}&agent&c=invite-form,member-list,clip-timeline,switch`))
    await b.page.waitForSelector('body[data-ready]')
    await wait(400)
    const one = async (name) => (await b.page.evaluate(() => window.__agent.snapshot())).find((c) => c.component === name)
    // `meanwhile` runs in the page while the person decides; then they say yes.
    const act = (step, meanwhile) => b.page.evaluate(async (step, body) => {
      window.__meanwhile = body ? new Function('step', `return (async () => { if (step.confirm) { ${body} } })()`) : undefined
      window.__allow = true
      return window.__agent.act({ steps: [step] })
    }, step, meanwhile)
    const later = 'await new Promise((r) => setTimeout(r, 120));'
    const changed = (r, name) => { assert.equal(r.ok, false, `${name} ran anyway`); assert.match(r.error.message, /changed while the person was deciding, so ".+" didn't run/, name) }

    // By the action's name, and by its button, marked or (an older copy) not.
    const invite = await one('invite-form')
    await act({ ref: invite.ref, action: 'add', args: ['ada@example.com'] })
    const sent = async () => (await one('invite-form')).state.sent.length
    const addOne = (who) => `document.querySelector('#invite-form [data-slot=invite-form]')[Symbol.for('uispace')].controller.add('${who}@example.com'); ${later}`
    changed(await act({ ref: invite.ref, action: 'send' }, addOne('bob')), 'the action')
    changed(await act({ ref: invite.ref, action: 'press', args: ['Send'] }, addOne('cy')), 'the button')
    await b.page.$eval('#invite-form [data-agent-confirm]', (e) => e.removeAttribute('data-agent-confirm'))
    changed(await act({ ref: invite.ref, action: 'press', args: ['Send'] }, addOne('di')), 'the unmarked button')
    assert.equal(await sent(), 0)
    // Nothing changed, however long it took: it runs. So it does when only the page's width moved.
    const r = await act({ ref: invite.ref, action: 'press', args: ['Send'] }, `document.documentElement.style.paddingRight = '15px'; ${later}`)
    assert.equal(r.ok, true, JSON.stringify(r.error))
    assert.ok((await sent()) >= 1)
    await b.page.evaluate(() => { document.documentElement.style.paddingRight = '' })

    // Gone from the page while they decided.
    const members = await one('member-list')
    const id = JSON.stringify(members.state).match(/"id":"([^"]+)"/)[1]
    changed(await act({ ref: members.ref, action: 'remove', args: [id] }, `document.querySelector('#member-list .frame').style.display = 'none'; document.querySelector('#member-list [data-slot=member-list]').setAttribute('data-agent-confirm', 'Something else')`), 'another sentence')

    // What moves by itself doesn't count (`agent.live`): a clip is deleted while the film plays on.
    const film = await one('clip-timeline')
    const clips = async () => { await wait(300); return b.page.$$eval('#clip-timeline [data-slot=clip-timeline-clip]', (l) => l.length) }
    await b.page.click('#clip-timeline [data-slot=clip-timeline-clip]')
    const had = await clips()
    await act({ ref: film.ref, action: 'toggle' })
    const cut = await act({ ref: film.ref, action: 'remove' }, 'await new Promise((r) => setTimeout(r, 400));')
    assert.equal(cut.ok, true, JSON.stringify(cut.error))
    assert.equal(await clips(), had - 1)
    // Another clip chosen meanwhile is another question.
    await b.page.click('#clip-timeline [data-slot=clip-timeline-clip]')
    const other = await act({ ref: film.ref, action: 'remove' }, `const c = [...document.querySelectorAll('#clip-timeline [data-slot=clip-timeline-clip]')].at(-1), r = c.getBoundingClientRect(), o = { bubbles: true, pointerId: 1, isPrimary: true, button: 0, clientX: r.x + r.width / 2, clientY: r.y + 5 }; c.dispatchEvent(new PointerEvent('pointerdown', { ...o, buttons: 1 })); c.dispatchEvent(new PointerEvent('pointerup', o)); c.click(); ${later}`)
    changed(other, 'another clip')
    assert.equal(await clips(), had - 1)

    // UI SDK's own primitives too (where the page shares one copy of its core).
    if (fw === 'react') {
      const sw = (await b.page.evaluate(() => window.__agent.snapshot())).find((c) => c.component === 'switch')
      const on = () => b.page.$eval('#switch [role=switch]', (e) => e.getAttribute('aria-checked'))
      await b.page.$eval('#switch .frame', (e) => e.setAttribute('data-agent-confirm', 'Turns it over'))
      const was = await on()
      changed(await act({ ref: sw.ref, action: 'setChecked', args: [was !== 'true'] }, `document.querySelector('#switch [role=switch]').click(); ${later}`), 'a switch')
      assert.notEqual(await on(), was, 'only the person turned it')
      const again = await act({ ref: sw.ref, action: 'setChecked', args: [was === 'true'] }, later)
      assert.equal(again.ok, true, JSON.stringify(again.error))
      assert.equal(await on(), was)
    }
    assert.deepEqual(b.errors, [])
  })
}
