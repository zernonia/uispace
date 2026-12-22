// The heroes you can try: a request, a week and a booking, with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/hero-request.ts',
  '../../packages/core/src/blocks/hero-calendar.ts',
  '../../packages/core/src/blocks/hero-booking.ts',
  '../../packages/theme/src/blocks-6.css',
  '../../registry/hero-request/hero-request.spec.mjs',
  '../../registry/hero-calendar/hero-calendar.spec.mjs',
  '../../registry/hero-booking/hero-booking.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: heroes you can try (request, calendar, booking)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c, ms) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
      await p.mouse.move(2, 2)
      await wait(ms)
    }
    const text = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const count = async (sel) => (await p.$$(sel)).length
    // On Web a segment or a radio is an element of its own, not a button.
    const pressText = async (scope, t) => {
      const at = await p.evaluate((scope, t) => {
        const e = [...document.querySelectorAll(`${scope} :is(button, [role=radio])`)].find((x) => x.textContent.replace(/\s+/g, ' ').trim().startsWith(t))
        e.scrollIntoView({ block: 'center' })
        const r = e.getBoundingClientRect()
        return [r.x + r.width / 2, r.y + r.height / 2]
      }, scope, t)
      await p.mouse.click(...at)
    }
    const log = () => p.$eval('#log', (e) => e.textContent)

    await visit('hero-request', 400)
    await p.$eval('#hero-request [data-slot=hero-request-panel]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(3600)
    assert.ok(await p.$eval('#hero-request [data-slot=hero-request-code]', (e) => e.offsetHeight) < 260, 'five lines of code, no stray space')
    assert.equal(await text('#hero-request [role=status]'), 'Delivered by SMS in 1.2 s', 'it sends once by itself')
    assert.match(await text('#hero-request [data-slot=hero-request-code]'), /\+351 912 555 014/)
    await pressText('#hero-request', 'On WhatsApp')
    await wait(2700)
    assert.match(await text('#hero-request [data-slot=hero-request-code]'), /\+55 11 95555 0147/, 'the code follows the recipient')
    assert.equal(await text('#hero-request [role=status]'), 'Delivered on WhatsApp in 0.6 s')
    assert.equal(await count('#hero-request [data-slot=hero-request-phone][data-arrived]'), 1)
    await pressText('#hero-request', 'Python')
    await wait(200)
    assert.match((await text('#hero-request [data-slot=hero-request-code]')).replace(/\s+/g, ''), /via=\[\s*'whatsapp'/)
    await pressText('#hero-request', 'Get API keys')
    assert.match(await log(), /Clicked primary/)

    await visit('hero-calendar', 400)
    await p.$eval('#hero-calendar [data-slot=hero-calendar-week]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(4000)
    const box = (id) => p.$eval(`#hero-calendar [data-id="${id}"]`, (e) => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, l: r.x, r: r.right, t: r.y, b: r.bottom } })
    const apart = (a, c) => a.r <= c.l + 1 || c.r <= a.l + 1 || a.b <= c.t + 1 || c.b <= a.t + 1
    assert.equal(await text('#hero-calendar [data-slot=hero-calendar-bar] [role=status]'), 'Quick sync moved to Tue 10:00. Ama knows why.', 'the first meeting finds a free time by itself')
    assert.ok(apart(await box('sync-0'), await box('write')), 'and leaves the focus block')
    // Dropped on a focus block, a meeting springs off it.
    const from = await box('lunch')
    const onto = await box('think')
    await p.mouse.move(from.x, from.y)
    await p.mouse.down()
    await p.mouse.move(from.x, from.y + 30, { steps: 4 })
    await p.mouse.move(onto.x, onto.y, { steps: 10 })
    await wait(60)
    await p.mouse.up()
    await wait(1600)
    assert.match(await text('#hero-calendar [data-slot=hero-calendar-bar] [role=status]'), /^Lunch with Rui moved to /)
    assert.ok(apart(await box('lunch'), await box('think')), 'the dropped meeting clears the focus block')
    assert.match(await log(), /Moved lunch/)
    await pressText('#hero-calendar', 'Get notified')
    await wait(200)
    assert.match(await text('#hero-calendar [data-slot=hero-calendar-note]'), /Enter your email/)
    await p.type('#hero-calendar input[type=email]', 'ada@example.com')
    await pressText('#hero-calendar', 'Get notified')
    await wait(300)
    assert.match(await text('#hero-calendar [data-slot=hero-calendar-done]'), /ada@example\.com/)

    await visit('hero-booking', 900)
    assert.equal((await text('#hero-booking [data-slot=hero-booking-go] button')).replace(/\s+/g, ' ').replace('16€', '16 €'), 'Book Sat 16 €45')
    await pressText('#hero-booking', 'Family')
    await pressText('#hero-booking', 'Wed 20')
    await wait(200)
    assert.match(await text('#hero-booking [data-slot=hero-booking-go] button'), /Book Wed 20\s*€80/, 'the button says what is booked')
    assert.equal(await count('#hero-booking [data-part=hero-booking-days] [data-disabled]'), 1, 'a full day cannot be chosen')
    await p.click('#hero-booking [data-slot=hero-booking-go] button')
    await wait(200)
    assert.match(await text('#hero-booking [data-slot=hero-booking-go] [role=status]'), /Family, Wed 20/)
    assert.match(await log(), /Booked family on wed/)

    assert.deepEqual(b.errors, [])
  })
}
