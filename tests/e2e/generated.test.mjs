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

const rect = (sel) => b.page.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, bottom: r.bottom } })
const pressText = async (scope, text) => {
  const p = await b.page.evaluate((scope, text) => {
    const el = [...document.querySelectorAll(`${scope} button`)].find((e) => e.textContent.trim() === text)
    const r = el.getBoundingClientRect()
    return [r.x + r.width / 2, r.y + r.height / 2]
  }, scope, text)
  await b.page.mouse.click(...p)
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: sheet opens, drags to full and flicks closed`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=sheet`))
    await b.page.waitForSelector('body[data-ready]')
    await b.page.$eval('#sheet', (e) => e.scrollIntoView({ block: 'center' }))
    const box = await rect('#sheet .sheet-demo')
    const panelTop = async () => (await rect('#sheet [data-slot=sheet-panel]')).y - box.y
    const snap = () => b.page.$eval('#sheet [data-slot=sheet]', (e) => e.getAttribute('data-snap'))

    assert.ok((await panelTop()) >= box.h - 1, 'starts hidden')
    assert.equal(await b.page.$eval('#sheet [data-slot=sheet-content] h3', (e) => e.textContent), 'Up next')

    await pressText('#sheet', 'Open')
    await settle()
    assert.equal(await snap(), '1')
    assert.ok(Math.abs((await panelTop()) - box.h * 0.6) < 4, 'rests at 40% height')
    assert.equal(await lastLog(), 'Half open')

    // Slow drag up by the handle: lands on the nearest snap, full.
    await drag(b.page, '#sheet [data-slot=sheet-handle]', 0, -box.h * 0.45, { steps: 16, stepMs: 25, hold: 120 })
    await settle()
    assert.equal(await snap(), '2')
    assert.equal(await lastLog(), 'Fully open')

    // A quick flick down from the handle projects past the middle snap: closed.
    await drag(b.page, '#sheet [data-slot=sheet-handle]', 0, 140, { steps: 5, stepMs: 10 })
    await settle()
    assert.equal(await snap(), '0')
    assert.equal(await lastLog(), 'Closed')
    assert.ok((await panelTop()) >= box.h - 1, 'hidden again')
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: lightbox morphs open from its tile and closes`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=lightbox`))
    await b.page.waitForSelector('body[data-ready]')
    await b.page.$eval('#lightbox', (e) => e.scrollIntoView({ block: 'center' }))
    const tile = await rect('#lightbox [data-id=fjord]')
    await b.page.mouse.click(tile.x + tile.w / 2, tile.y + tile.h / 2)
    await wait(60)
    const early = await rect('[data-slot=lightbox-photo]')
    await settle()
    const open = await rect('[data-slot=lightbox-photo]')
    assert.ok(early.w < open.w - 20, `grows from the tile (${early.w} → ${open.w})`)
    assert.ok(open.w > tile.w * 2)
    assert.equal(await b.page.$eval('[data-slot=lightbox-caption]', (e) => e.textContent), 'Fjord')
    assert.equal(await b.page.$$eval('#lightbox [data-id=fjord] [data-slot=lightbox-tile]', (l) => l.length), 0)
    assert.equal(await lastLog(), 'Opened Fjord')

    await b.page.keyboard.press('Escape')
    await settle()
    assert.equal(await b.page.$$eval('[data-slot=lightbox-overlay]', (l) => l.length), 0)
    assert.equal(await lastLog(), 'Closed Fjord')

    // Drag the open photo away to close it.
    const moss = await rect('#lightbox [data-id=moss]')
    await b.page.mouse.click(moss.x + moss.w / 2, moss.y + moss.h / 2)
    await settle()
    await drag(b.page, '[data-slot=lightbox-photo]', 30, 220, { steps: 10, stepMs: 16 })
    await settle()
    assert.equal(await b.page.$$eval('[data-slot=lightbox-overlay]', (l) => l.length), 0)
    assert.equal(await lastLog(), 'Closed Moss forest')
    assert.equal(await b.page.$$eval('#lightbox [data-slot=lightbox-tile]', (l) => l.length), 6)
    assert.deepEqual(b.errors, [])
  })
}
