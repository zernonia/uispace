// More heroes you can try (notes, projects, a cited answer, a game, an issue) and the account page,
// with a real mouse and keyboard in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/blocks/{hero-notes,hero-projects,hero-answer,hero-game,hero-issue,auth-split,logo-mark,logos-cycle,logos-marquee}.ts',
  '../../packages/theme/src/blocks-6.css',
  '../../registry/{hero-notes,hero-projects,hero-answer,hero-game,hero-issue,auth-split,hero-split,logos-cycle}/*.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: heroes you can try (notes, projects, answer, game, issue) and the account page`, async () => {
    b.errors.length = 0
    const p = b.page
    await p.setViewport({ width: 1300, height: 900 })
    const visit = async (c, ms) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
      await p.mouse.move(2, 2)
      await wait(ms)
    }
    const text = (sel) => p.$eval(sel, (e) => e.textContent.replace(/\s+/g, ' ').trim())
    const count = async (sel) => (await p.$$(sel)).length
    const log = () => p.$eval('#log', (e) => e.textContent)
    const at = (scope, t) => p.evaluate((scope, t) => {
      const e = [...document.querySelectorAll(`${scope} :is(button, [role=radio])`)].find((x) => x.textContent.replace(/\s+/g, ' ').trim().startsWith(t))
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    }, scope, t)
    const press = async (scope, t) => p.mouse.click(...await at(scope, t))

    // Notes: scattered, then sorted by itself, each under its finding.
    await visit('hero-notes', 300)
    await p.$eval('#hero-notes [data-slot=hero-notes-table]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(3600)
    const columns = () => p.$$eval('#hero-notes [data-slot=hero-notes-note]', (l) => new Set(l.map((e) => Math.round(e.getBoundingClientRect().x))).size)
    assert.equal(await columns(), 3, 'nine notes stand in three columns')
    assert.equal(await count('#hero-notes [data-slot=hero-notes-table][data-sorted]'), 1)
    await press('#hero-notes', 'Scatter them again')
    await wait(1800)
    assert.ok(await columns() > 3, 'and scatter when asked')
    assert.equal(await text('#hero-notes [data-slot=hero-notes-stage] > button'), 'Make sense of it')

    // Projects: the pointer and the arrow keys change the photo.
    await visit('hero-projects', 700)
    const shown = () => p.$eval('#hero-projects [data-slot=hero-projects-photos] img[data-on]', (e) => e.alt)
    assert.match(await shown(), /balconies/)
    await p.mouse.move(...await at('#hero-projects', 'Pine House'), { steps: 4 })
    await wait(1000)
    assert.match(await shown(), /pine trunks/, 'pointing at a project shows it')
    await press('#hero-projects', 'Pine House')
    await p.mouse.move(2, 2)
    await p.keyboard.press('ArrowDown')
    await wait(1000)
    assert.match(await shown(), /spiral stair/, 'the arrow keys do too')
    assert.match(await log(), /Viewing aula/)
    assert.equal(await count('#hero-projects [data-slot=hero-projects-photos] img[data-on]'), 1)

    // Answer: arrives by itself, a number lights its source, another question starts over.
    await visit('hero-answer', 300)
    await p.$eval('#hero-answer [data-slot=hero-answer-panel]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(5200)
    assert.equal(await count('#hero-answer [data-slot=hero-answer-sentence][data-shown]'), 3)
    assert.equal(await text('#hero-answer [role=status]'), '412 sources read in 9 minutes')
    const cite = await p.$('#hero-answer [data-slot=hero-answer-cite]')
    await cite.hover()
    await wait(200)
    assert.match(await text('#hero-answer [data-slot=hero-answer-sources] li[data-on]'), /Cell chemistry/, 'pointing at 1 lights source 1')
    await press('#hero-answer', 'Street trees')
    await wait(4600)
    assert.match(await text('#hero-answer [data-slot=hero-answer-text] h2'), /street trees/)
    assert.equal(await count('#hero-answer [data-slot=hero-answer-sentence][data-shown]'), 3)

    // Game: too many is refused, ten wins and deals again.
    await visit('hero-game', 900)
    const num = async (n) => { await press('#hero-game [data-slot=hero-game-numbers]', n); await wait(150) }
    await num('6'); await num('8')
    assert.match(await text('#hero-game [role=status]'), /Too many/)
    assert.equal(await count('#hero-game [data-slot=hero-game-frame] [data-on]'), 6)
    await num('4')
    assert.equal(await text('#hero-game [role=status]'), '6 + 4 makes 10. Nice!')
    assert.equal(await text('#hero-game [data-slot=hero-game-stars]'), '★1 star')
    assert.match(await log(), /6 \+ 4 makes ten/)
    await wait(2300)
    assert.equal(await count('#hero-game [data-slot=hero-game-frame] [data-on]'), 0)
    assert.equal(await text('#hero-game [data-slot=hero-game-numbers]').then((t) => t.replace(/\D/g, '')), '2575')

    // Issue: opens once, turns by button, by pulling, and falls back when let go early.
    await visit('hero-issue', 300)
    await p.$eval('#hero-issue [data-slot=hero-issue-book]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(3200)
    const where = () => text('#hero-issue [data-slot=hero-issue-controls] [role=status]')
    assert.equal(await where(), 'Pages 2 and 3', 'it opens by itself')
    const book = await p.$eval('#hero-issue [data-slot=hero-issue-book]', (e) => { const r = e.getBoundingClientRect(); return { l: r.x, r: r.right, y: r.y + r.height / 2 } })
    const pull = async (from, to) => {
      await p.mouse.move(from, book.y)
      await p.mouse.down()
      await p.mouse.move(from + (to - from) * 0.3, book.y, { steps: 5 })
      await p.mouse.move(to, book.y, { steps: 12 })
      await wait(140)
      await p.mouse.up()
      await wait(1500)
    }
    await pull(book.r - 20, book.l + 40)
    assert.equal(await where(), 'Pages 4 and 5', 'pulled across, the page turns')
    await pull(book.r - 20, book.r - 110)
    assert.equal(await where(), 'Pages 4 and 5', 'let go early, it falls back')
    await pull(book.l + 20, book.r - 40)
    assert.equal(await where(), 'Pages 2 and 3', 'and back the other way')
    await press('#hero-issue', 'Back')
    await wait(1300)
    assert.equal(await where(), 'Cover')

    // Account: checks, a new account, a lost password.
    await visit('auth-split', 500)
    await press('#auth-split', 'Sign in')
    await wait(500)
    assert.match(await text('#auth-split [data-slot=auth-split-error]'), /email/)
    assert.equal(await p.evaluate(() => document.activeElement.name), 'email', 'the field to fix has focus')
    await press('#auth-split', 'Create an account')
    await wait(500)
    assert.equal(await text('#auth-split h1'), 'Start your free month')
    await p.type('#auth-split input[name=name]', 'Ada')
    await p.type('#auth-split input[name=email]', 'ada@example.com')
    await p.type('#auth-split input[name=password]', 'engine-1843')
    await p.keyboard.press('Enter')
    await wait(200)
    assert.match(await log(), /signup: ada@example\.com/)
    await press('#auth-split', 'Sign in')
    await wait(500)
    await press('#auth-split', 'Forgot it?')
    await wait(500)
    assert.equal(await count('#auth-split input[name=password]'), 0)
    await p.$eval('#auth-split input[name=email]', (e) => e.select())
    await p.type('#auth-split input[name=email]', 'ada@example.com')
    await press('#auth-split', 'Send the link')
    await wait(300)
    assert.match(await text('#auth-split [data-slot=auth-split-sent]'), /on its way to ada@example\.com/)

    // Made-up logos do not repeat a mark in one list.
    await visit('logos-cycle', 300)
    const marks = await p.$$eval('#logos-cycle [data-slot=logo-mark] path', (l) => l.map((e) => e.getAttribute('d')))
    assert.equal(new Set(marks).size, marks.length)
    assert.deepEqual(b.errors, [])
  })
}
