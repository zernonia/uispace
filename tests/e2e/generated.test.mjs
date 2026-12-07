// uiverse's own components, generated from registry specs, driven with a real mouse in
// all six frameworks: the same gestures must give the same results everywhere.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'

const FRAMEWORKS = ['react', 'vue', 'svelte', 'solid', 'angular', 'web']
let b
before(async () => { b = await startBrowser() })
after(() => b.close())

const TOP = '#swipe-deck [data-slot=swipe-deck-card]'
const titles = () => b.page.$$eval('#swipe-deck [data-slot=swipe-deck-card]', (l) => l.map((c) => c.textContent.trim().split(/\s{2,}|\n/)[0]))
const button = (label) => b.page.evaluate((label) => {
  const el = [...document.querySelectorAll('#swipe-deck [data-slot=swipe-deck-actions] button')].find((e) => e.textContent.trim() === label)
  const r = el.getBoundingClientRect()
  return { at: [r.x + r.width / 2, r.y + r.height / 2], disabled: el.disabled }
}, label)
const click = async (label) => b.page.mouse.click(...(await button(label)).at)
const lastLog = () => b.page.$eval('#log', (e) => e.textContent)
const settle = (ms = 900) => wait(ms)

for (const fw of FRAMEWORKS) {
  test(`${fw}: swipe deck throws, snaps back and undoes`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=swipe-deck`))
    await b.page.waitForSelector('body[data-ready]')
    await b.page.$eval('#swipe-deck', (e) => e.scrollIntoView({ block: 'center' }))
    assert.equal((await titles()).length, 5)
    assert.equal((await button('Undo')).disabled, true)

    // A short drag springs back.
    await drag(b.page, TOP, 40, 0, { steps: 10, stepMs: 30, hold: 200 })
    await settle()
    assert.equal((await titles()).length, 5)
    assert.ok(Math.abs(await translateX(b.page, TOP)) < 1, 'top card back in place')

    // A long drag right throws the card: liked.
    await drag(b.page, TOP, 260, 10)
    await settle()
    assert.deepEqual((await titles())[0].startsWith('Lisbon'), true)
    assert.equal(await lastLog(), 'Liked Kyoto')
    assert.equal((await button('Undo')).disabled, false)

    // Undo flies it back on top.
    await click('Undo')
    await settle()
    assert.equal((await titles()).length, 5)
    assert.ok((await titles())[0].startsWith('Kyoto'))
    assert.equal(await lastLog(), 'Brought back Kyoto')

    // The buttons throw too; once empty, the empty slot shows and the buttons disable.
    await click('Nope')
    await settle()
    assert.equal(await lastLog(), 'Passed on Kyoto')
    for (let i = 0; i < 4; i++) { await click('Like'); await settle(700) }
    assert.equal((await titles()).length, 0)
    assert.equal(await b.page.$eval('#swipe-deck [data-slot=swipe-deck-empty]', (e) => e.textContent.trim()), 'All caught up. Undo brings one back.')
    assert.equal((await button('Like')).disabled, true)
    assert.deepEqual(b.errors, [])
  })
}
