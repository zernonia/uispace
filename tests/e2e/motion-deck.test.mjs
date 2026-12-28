// Motion components: swipe deck, sheet, lightbox, number ticker, dock, toaster, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, TOP, titles, button, click, lastLog, settle, rect, pressText, centerOf, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/dock.ts',
  '../../packages/core/src/components/lightbox.ts',
  '../../packages/core/src/components/number-ticker.ts',
  '../../packages/core/src/components/sheet.ts',
  '../../packages/core/src/components/swipe-deck.ts',
  '../../packages/core/src/components/toaster.ts',
  '../../packages/theme/src/animated.css',
  '../../packages/theme/src/motion.css',
  '../../registry/dock/dock.spec.mjs',
  '../../registry/lightbox/lightbox.spec.mjs',
  '../../registry/number-ticker/number-ticker.spec.mjs',
  '../../registry/sheet/sheet.spec.mjs',
  '../../registry/swipe-deck/swipe-deck.spec.mjs',
  '../../registry/toaster/toaster.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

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

    // The keyboard: opening moves focus in, the handle steps through the snaps, Escape closes
    // it and gives focus back to the button that opened it; hidden, it is inert.
    assert.equal(await b.page.$eval('#sheet [data-slot=sheet-panel]', (e) => e.inert), true, 'a hidden sheet is inert')
    await pressText('#sheet', 'Open')
    await settle()
    const active = () => b.page.evaluate(() => document.activeElement?.getAttribute('data-slot') ?? document.activeElement?.textContent.trim())
    assert.equal(await active(), 'sheet-panel', 'opening moves focus into the sheet')
    await b.page.keyboard.press('Tab')
    assert.equal(await active(), 'sheet-handle', 'the handle is the first stop')
    await b.page.keyboard.press('ArrowUp')
    await settle()
    assert.equal(await snap(), '2', 'ArrowUp raises it')
    await b.page.keyboard.press('Home')
    await settle()
    assert.equal(await snap(), '1', 'Home takes it to the lowest open snap')
    await b.page.keyboard.press('Enter')
    await settle()
    assert.equal(await snap(), '2', 'pressing the handle steps up')
    await b.page.keyboard.press('Escape')
    await settle()
    assert.equal(await snap(), '0', 'Escape closes it')
    assert.equal(await active(), 'Open', 'focus goes back to the button that opened it')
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
    // Nothing on the page is over it, whatever its z-index; and focus is inside, and stays.
    assert.deepEqual(await b.page.evaluate(() => {
      const over = Object.assign(document.createElement('div'), { id: 'over' })
      over.style.cssText = 'position:fixed;inset:0;z-index:2147483647'
      document.body.append(over)
      const hit = [[5, 5], [innerWidth - 5, innerHeight / 2], [innerWidth / 2, innerHeight / 2]].map(([x, y]) => !!document.elementFromPoint(x, y)?.closest('[data-slot=lightbox-overlay]'))
      over.remove()
      const r = document.querySelector('[data-slot=lightbox-overlay]').getBoundingClientRect()
      return [...hit, r.width === document.documentElement.clientWidth, r.height === innerHeight]
    }), [true, true, true, true, true])
    await b.page.keyboard.press('Tab')
    assert.equal(await b.page.evaluate(() => document.activeElement.dataset.slot), 'lightbox-close')

    await b.page.keyboard.press('Escape')
    await settle()
    assert.equal(await b.page.$$eval('[data-slot=lightbox-overlay]', (l) => l.length), 0)
    assert.equal(await lastLog(), 'Closed Fjord')
    assert.equal(await b.page.evaluate(() => document.activeElement.closest('[data-id]')?.dataset.id), 'fjord', 'focus goes back to its tile')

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

for (const fw of FRAMEWORKS) {
  test(`${fw}: number ticker rolls each digit to the new value`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=number-ticker`))
    await b.page.waitForSelector('body[data-ready]')
    const reels = () => b.page.$$eval('#number-ticker [data-slot=number-ticker-char]', (l) => l.map((c) => {
      const reel = c.querySelector('[data-slot=number-ticker-reel]')
      if (!reel) return c.textContent.trim()
      const em = parseFloat(getComputedStyle(c).fontSize) * 1.15
      return String(Math.round(-new DOMMatrix(getComputedStyle(reel).transform).f / em || -parseFloat(getComputedStyle(reel).translate.split(' ')[1] ?? '0') / em))
    }).join(''))
    const label = () => b.page.$eval('#number-ticker [data-slot=number-ticker]', (e) => e.getAttribute('aria-label'))
    await settle(1000) // digits roll in when first shown
    assert.equal(await reels(), await label())
    const before = await label()
    await pressText('#number-ticker', 'Shuffle')
    await settle(1200)
    const after = await label()
    assert.notEqual(after, before)
    assert.equal(await reels(), after, 'every reel shows its digit')
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: dock magnifies under the pointer and bounces on click`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=dock`))
    await b.page.waitForSelector('body[data-ready]')
    const widths = () => b.page.$$eval('#dock [data-slot=dock-item]', (l) => l.map((e) => Math.round(e.getBoundingClientRect().width)))
    const base = (await widths())[0]
    const [x, y] = await centerOf('#dock [data-slot=dock-item]', 2)
    await b.page.mouse.move(x - 40, y + 4)
    await b.page.mouse.move(x, y + 4, { steps: 6 })
    await settle(500)
    const w = await widths()
    assert.ok(w[2] > base * 1.5, `pointed item grows (${w})`)
    assert.ok(w[1] > w[0] && w[3] > w[5], `neighbours grow less (${w})`)
    await b.page.mouse.click(...(await centerOf('#dock [data-slot=dock-item]', 2)))
    await wait(150)
    const lifted = await b.page.$$eval('#dock [data-slot=dock-icon]', (l) => l[2].style.transform)
    assert.match(lifted, /translateY\(-/, 'icon bounces')
    assert.equal(await lastLog(), 'Opened Mail')
    await b.page.mouse.move(5, 5)
    await settle(600)
    assert.deepEqual([...new Set(await widths())], [base], 'all back to rest')
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: toaster stacks, fans out on hover, dismisses by click and swipe`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=toaster`))
    await b.page.waitForSelector('body[data-ready]')
    await b.page.$eval('#toaster', (e) => e.scrollIntoView({ block: 'center' }))
    for (let i = 0; i < 3; i++) { await pressText('#toaster .toast-demo', 'Show a toast'); await wait(120) }
    await b.page.mouse.move(5, 5)
    await settle(700)
    const rects = () => b.page.$$eval('#toaster [data-slot=toaster-toast]', (l) => l.map((e) => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, w: r.width } }))
    let r = await rects()
    assert.equal(r.length, 3)
    assert.ok(r[1].w < r[0].w && r[1].top < r[0].top && r[1].bottom > r[0].top, 'collapsed: tucked behind the newest')

    await b.page.mouse.move(...(await centerOf('#toaster [data-slot=toaster-toast]', 0)))
    await settle(700)
    r = await rects()
    assert.ok(r[1].bottom <= r[0].top + 1 && r[2].bottom <= r[1].top + 1, 'hover fans them out')

    await b.page.mouse.click(...(await centerOf('#toaster [data-slot=toaster-toast-close]', 0)))
    await settle(600)
    assert.equal((await rects()).length, 2)

    await drag(b.page, '#toaster [data-slot=toaster-toast] [data-slot=toaster-toast-title]', 160, 0, { steps: 8, stepMs: 16 })
    await settle(600)
    assert.equal((await rects()).length, 1)

    // Timers run once the pointer leaves: the last one goes by itself.
    await b.page.mouse.move(5, 5)
    await wait(4600)
    assert.equal((await rects()).length, 0)
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: swipe deck stays centred under rapid throws and undos`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=swipe-deck`))
    await b.page.waitForSelector('body[data-ready]')
    await b.page.$eval('#swipe-deck', (e) => e.scrollIntoView({ block: 'center' }))
    const lefts = () => b.page.$$eval('#swipe-deck [data-slot=swipe-deck-card]', (l) => l.map((c) => Math.round(c.getBoundingClientRect().left)))
    const rest = await lefts()
    for (const label of ['Like', 'Nope', 'Like']) { await click(label); await wait(380) }
    for (let i = 0; i < 3; i++) { await click('Undo'); await wait(90) }
    // Throw, then undo the moment the card has left (while it is still flying away).
    await click('Nope'); await wait(300)
    await click('Undo'); await wait(60)
    await settle(1500)
    assert.deepEqual(await lefts(), rest, 'every card back where it started')
    assert.ok((await titles())[0].startsWith('Kyoto'))
    assert.deepEqual(b.errors, [])
  })
}
