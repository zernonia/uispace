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
    el.scrollIntoView({ block: 'nearest' })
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

const centerOf = async (sel, i = 0) => b.page.$$eval(sel, (l, i) => { const r = l[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, i)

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

/** Snapshot of a WebGL canvas, downsampled: lit pixel count and a coarse fingerprint. */
const sampleCanvas = (sel) => b.page.$eval(sel, (c) => {
  const t = document.createElement('canvas')
  t.width = t.height = 48
  const x = t.getContext('2d')
  x.drawImage(c, 0, 0, 48, 48)
  const d = x.getImageData(0, 0, 48, 48).data
  let lit = 0
  const print = []
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] > 10) lit++
    print.push(d[i] + d[i + 1] + d[i + 2] + d[i + 3])
  }
  return { lit, print, frames: Number(c.dataset.frames ?? 0) }
})
const differs = (a, b) => a.print.reduce((n, v, i) => n + (Math.abs(v - b.print[i]) > 24 ? 1 : 0), 0)

for (const fw of FRAMEWORKS) {
  test(`${fw}: pro WebGL components render, react to input and animate`, async () => {
    b.errors.length = 0
    await b.page.goto(b.url(`components.html?fw=${fw}&c=aurora,particle-text,globe`))
    await b.page.waitForSelector('body[data-ready]')
    await wait(900)

    // Aurora: fills its box, keeps drifting, content sits on top.
    const a1 = await sampleCanvas('#aurora [data-slot=aurora-canvas]')
    assert.equal(a1.lit, 48 * 48, 'aurora fills its box')
    await wait(500)
    assert.ok(differs(a1, await sampleCanvas('#aurora [data-slot=aurora-canvas]')) > 20, 'aurora drifts')
    assert.equal(await b.page.$eval('#aurora [data-slot=aurora-content] h3', (e) => e.textContent), 'Ship motion everywhere')

    // Particle text: draws the word, the pointer scatters it, a new word re-forms.
    const word = await sampleCanvas('#particle-text canvas')
    assert.ok(word.lit > 60, `word drawn (${word.lit})`)
    assert.equal(await b.page.$eval('#particle-text [data-slot=particle-text]', (e) => e.getAttribute('aria-label')), 'uiverse')
    const [px, py] = await b.page.$eval('#particle-text canvas', (c) => { const r = c.getBoundingClientRect(); return [r.x + r.width * 0.3, r.y + r.height / 2] })
    await b.page.mouse.move(px - 60, py)
    await b.page.mouse.move(px, py, { steps: 6 })
    await wait(250)
    assert.ok(differs(word, await sampleCanvas('#particle-text canvas')) > 6, 'pointer scatters particles')
    await b.page.mouse.move(5, 5)
    await pressText('#particle-text', 'Next word')
    await wait(1600)
    assert.equal(await b.page.$eval('#particle-text [data-slot=particle-text]', (e) => e.getAttribute('aria-label')), 'motion')
    assert.ok(differs(word, await sampleCanvas('#particle-text canvas')) > 40, 'new word formed')

    // Globe: turns on its own, and a drag spins it further.
    const g1 = await sampleCanvas('#globe canvas')
    assert.ok(g1.lit > 100)
    await drag(b.page, '#globe [data-slot=globe]', 160, 0, { steps: 10, stepMs: 12 })
    await wait(120)
    assert.ok(differs(g1, await sampleCanvas('#globe canvas')) > 30, 'drag spins the globe')
    assert.deepEqual(b.errors, [])
  })
}

const cssVar = (sel, name) => b.page.$eval(sel, (e, name) => parseFloat(getComputedStyle(e).getPropertyValue(name)) || 0, name)
const box = (sel) => b.page.$eval(sel, (e) => { e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })

for (const fw of FRAMEWORKS) {
  test(`${fw}: magnetic, tilt, text reveal, marquee, pill tabs, spotlight, coverflow, confetti, metaballs, dot field`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(300)
    }

    await visit('magnetic')
    let r = await box('#magnetic [data-slot=magnetic]')
    await b.page.mouse.move(r.x + r.w + 10, r.y + r.h / 2, { steps: 4 })
    await wait(500)
    assert.ok((await cssVar('#magnetic [data-slot=magnetic]', '--magnetic-x')) > 3, 'leans toward the pointer')
    await b.page.mouse.move(2, 2)
    await wait(900)
    assert.ok(Math.abs(await cssVar('#magnetic [data-slot=magnetic]', '--magnetic-x')) < 0.5, 'springs back')

    await visit('tilt-card')
    r = await box('#tilt-card [data-slot=tilt-card]')
    await b.page.mouse.move(r.x + r.w * 0.15, r.y + r.h * 0.15, { steps: 4 })
    await wait(500)
    assert.ok((await cssVar('#tilt-card [data-slot=tilt-card]', '--tilt-x')) > 3 && (await cssVar('#tilt-card [data-slot=tilt-card]', '--tilt-y')) < -3, 'tilts toward the corner')

    await visit('text-reveal')
    const reveal = () => b.page.$eval('#text-reveal [data-slot=text-reveal]', (e) => ({ label: e.querySelector('[data-slot=sr-only]')?.textContent.trim(), parts: e.querySelectorAll('[data-slot=text-reveal-part]').length, visible: e.hasAttribute('data-visible'), shown: [...e.querySelectorAll('[data-slot=text-reveal-part]')].every((p) => getComputedStyle(p).opacity === '1') }))
    await wait(1200)
    let t = await reveal()
    assert.ok(t.visible && t.shown && t.parts === 7, `revealed (${JSON.stringify(t)})`)
    await pressText('#text-reveal', 'Next line')
    await wait(1400)
    t = await reveal()
    assert.equal(t.label, 'Write it once. Ship it six ways.')
    assert.ok(t.shown && t.parts === 7)

    await visit('marquee')
    const offset = () => b.page.$eval('#marquee [data-slot=marquee-track]', (e) => parseFloat(e.style.translate) || 0)
    const o1 = await offset()
    await wait(400)
    assert.ok(Math.abs((await offset()) - o1) > 10, 'drifts')

    await visit('pill-tabs')
    await pressText('#pill-tabs', 'Settings')
    await wait(900)
    assert.equal(await b.page.$eval('#pill-tabs [data-id=settings]', (e) => e.getAttribute('aria-selected')), 'true')
    assert.equal(await lastLog(), 'Showing Settings')
    const pill = await box('#pill-tabs [data-slot=pill-tabs-pill]')
    const tab = await box('#pill-tabs [data-id=settings]')
    assert.ok(Math.abs(pill.x - tab.x) < 2 && Math.abs(pill.w - tab.w) < 2, 'pill sits under the chosen tab')

    await visit('spotlight')
    r = await box('#spotlight [data-slot=spotlight-card]')
    await b.page.mouse.move(r.x + 30, r.y + 20, { steps: 3 })
    await wait(200)
    assert.ok(await b.page.$eval('#spotlight [data-slot=spotlight]', (e) => e.hasAttribute('data-lit')))
    assert.ok(Math.abs((await cssVar('#spotlight [data-slot=spotlight-card]', '--spot-x')) - 30) < 3, 'light at the pointer')

    await visit('coverflow')
    await drag(b.page, '#coverflow [data-slot=coverflow-stage]', -220, 0, { steps: 10, stepMs: 16 })
    await wait(900)
    const caption = await b.page.$eval('#coverflow [data-slot=coverflow-caption]', (e) => e.textContent)
    assert.notEqual(caption, 'Dawn', 'a drag moves to another cover')
    assert.equal(await lastLog(), `Now showing ${caption}`)
    const centre = await b.page.$eval('#coverflow [data-active]', (e) => e.getAttribute('aria-label'))
    assert.equal(centre, caption)

    await visit('confetti')
    await pressText('#confetti', 'Celebrate')
    await wait(200)
    assert.ok((await sampleCanvas('#confetti canvas')).lit > 3, 'confetti flies')

    await visit('metaballs')
    await wait(600)
    assert.ok((await sampleCanvas('#metaballs canvas')).lit > 50, 'blobs drawn')

    await visit('dot-field')
    await wait(300)
    const d1 = await sampleCanvas('#dot-field canvas')
    assert.ok(d1.lit > 50, 'dots drawn')
    r = await box('#dot-field [data-slot=dot-field]')
    await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2)
    await wait(250)
    assert.ok(differs(d1, await sampleCanvas('#dot-field canvas')) > 30, 'click sends a ripple')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: twenty more (ring, typewriter, scramble, ripple, theme toggle, avatars, shine, steps, todo, compare, search, sortable, preview, flip clock, radial, wave lines, orb, halftone, trail, starfield)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(250)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }

    await visit('progress-ring')
    await pressText('#progress-ring', 'Shuffle')
    await wait(1300)
    const v = await attr('#progress-ring [data-slot=progress-ring]', 'aria-valuenow')
    assert.equal(await textOf('#progress-ring [data-slot=progress-ring-value]'), `${v}%`, 'the number lands on the value')

    await visit('typewriter')
    await wait(1200)
    const typed = await textOf('#typewriter [data-slot=typewriter-text]')
    assert.ok(typed.length > 2 && 'Build once.'.startsWith(typed), `types (${typed})`)

    await visit('scramble-text')
    await wait(1600)
    assert.equal(await b.page.$eval('#scramble-text [data-slot=scramble-text]', (e) => [...e.childNodes].filter((n) => n.nodeType !== 8 && n.dataset?.slot !== 'sr-only').map((n) => n.textContent).join('').trim()), await b.page.$eval('#scramble-text [data-slot=scramble-text]', (e) => e.querySelector('[data-slot=sr-only]')?.textContent.trim()))
    await pressText('#scramble-text', 'Next line')
    await wait(1800)
    assert.equal(await b.page.$eval('#scramble-text [data-slot=scramble-text]', (e) => [...e.childNodes].filter((n) => n.nodeType !== 8 && n.dataset?.slot !== 'sr-only').map((n) => n.textContent).join('').trim()), 'Motion that feels native, in every framework.')

    await visit('ripple')
    let r = await box('#ripple button')
    await b.page.mouse.move(r.x + 20, r.y + r.h / 2)
    await b.page.mouse.down()
    await wait(120)
    assert.equal((await b.page.$$('#ripple [data-slot=ripple-wave]')).length, 1, 'a ripple spreads')
    await b.page.mouse.up()
    await wait(1100)
    assert.equal((await b.page.$$('#ripple [data-slot=ripple-wave]')).length, 0, 'and fades')

    await visit('theme-toggle')
    await clickSel('#theme-toggle [data-slot=theme-toggle]')
    await wait(100)
    assert.equal(await attr('#theme-toggle [data-slot=theme-toggle]', 'aria-pressed'), 'true')
    assert.equal(await lastLog(), 'Dark theme')

    await visit('avatar-stack')
    assert.equal((await b.page.$$('#avatar-stack [data-slot=avatar-stack-item]')).length, 5)
    assert.equal(await textOf('#avatar-stack [data-slot=avatar-stack-more]'), '+2')

    await visit('shine-border')
    assert.ok(await b.page.$eval('#shine-border [data-slot=shine-border]', (e) => e.getAnimations().length > 0), 'shine runs')

    await visit('steps')
    await pressText('#steps', 'Next')
    await wait(200)
    assert.equal(await textOf('#steps [aria-current=step] [data-slot=steps-label]'), 'Team')

    await visit('todo-check')
    await clickSel('#todo-check [aria-label="Ship it"]')
    await wait(100)
    assert.equal(await attr('#todo-check [aria-label="Ship it"]', 'aria-checked'), 'true')
    assert.equal(await textOf('#todo-check [data-slot=todo-check-summary]'), '2 left')
    assert.equal(await lastLog(), 'Ship it: done')

    await visit('compare-slider')
    r = await box('#compare-slider [data-slot=compare-slider]')
    await b.page.mouse.click(r.x + r.w * 0.25, r.y + r.h / 2)
    await wait(400)
    assert.ok(Math.abs(Number(await attr('#compare-slider [data-slot=compare-slider]', 'aria-valuenow')) - 25) <= 1, 'wipes to the pointer')

    await visit('expanding-search')
    await clickSel('#expanding-search [data-slot=expanding-search-button]')
    await wait(500)
    assert.ok(await b.page.$eval('#expanding-search [data-slot=expanding-search]', (e) => e.hasAttribute('data-open')))
    await b.page.keyboard.type('springs')
    await b.page.keyboard.press('Enter')
    await wait(100)
    assert.equal(await lastLog(), 'Searching for “springs”')

    await visit('sortable-list')
    const order = () => b.page.$$eval('#sortable-list [data-slot=sortable-label]', (l) => l.map((e) => e.textContent).join(','))
    r = await box('#sortable-list [data-slot=sortable-handle]')
    const step = (await box('#sortable-list [data-slot=sortable-item]:nth-child(2)')).y - (await box('#sortable-list [data-slot=sortable-item]')).y
    await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2)
    await b.page.mouse.down()
    for (let i = 1; i <= 12; i++) { await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2 + (step * 2.1 * i) / 12); await wait(16) }
    await b.page.mouse.up()
    await wait(700)
    assert.equal(await order(), 'Motion,Springs,Intro,Gestures,Outro')
    assert.equal(await lastLog(), 'Moved Intro to 3')

    await visit('hover-preview')
    r = await box('#hover-preview [data-slot=hover-preview-item]:nth-child(2)')
    await b.page.mouse.move(r.x + 40, r.y + r.h / 2, { steps: 4 })
    await wait(300)
    assert.ok(await b.page.$eval('#hover-preview [data-slot=hover-preview-card]', (e) => e.hasAttribute('data-open')))
    assert.equal(await textOf('#hover-preview [data-slot=hover-preview-card]'), 'Swipe deck')

    await visit('flip-clock')
    const l1 = await attr('#flip-clock [data-slot=flip-clock]', 'aria-label')
    assert.match(l1, /^\d\d:\d\d:\d\d$/)
    await wait(1100)
    assert.notEqual(await attr('#flip-clock [data-slot=flip-clock]', 'aria-label'), l1, 'ticks')

    await visit('radial-menu')
    await clickSel('#radial-menu [data-slot=radial-menu-trigger]')
    await wait(600)
    assert.ok(await b.page.$eval('#radial-menu [data-slot=radial-menu]', (e) => e.hasAttribute('data-open')))
    await clickSel('#radial-menu [aria-label="New note"]')
    await wait(100)
    assert.equal(await lastLog(), 'New note')
    assert.ok(!(await b.page.$eval('#radial-menu [data-slot=radial-menu]', (e) => e.hasAttribute('data-open'))))

    for (const c of ['wave-lines', 'orb', 'halftone']) {
      await visit(c)
      await wait(300)
      assert.ok((await sampleCanvas(`#${c} canvas`)).lit > 500, `${c} draws`)
    }
    await visit('cursor-trail')
    r = await box('#cursor-trail [data-slot=cursor-trail]')
    await b.page.mouse.move(r.x + 20, r.y + 20)
    await b.page.mouse.move(r.x + r.w - 20, r.y + r.h - 20, { steps: 12 })
    assert.ok((await sampleCanvas('#cursor-trail canvas')).lit > 10, 'the trail follows')
    await visit('starfield')
    const s1 = await sampleCanvas('#starfield canvas')
    assert.ok(s1.lit > 20)
    r = await box('#starfield [data-slot=starfield]')
    await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2)
    await b.page.mouse.down()
    await wait(500)
    assert.ok(differs(s1, await sampleCanvas('#starfield canvas')) > 20, 'warp')
    await b.page.mouse.up()
    assert.deepEqual(b.errors, [])
  })
}

const THREE_SHADERS = ['glass-blob', 'iridescent-knot', 'particle-morph', 'synth-terrain', 'silk', 'warp-tunnel', 'crystal', 'galaxy', 'breathing-sphere', 'neon-grid', 'hologram-card', 'gradient-mesh', 'caustics', 'voronoi', 'plasma', 'ink-smoke', 'liquid-chrome', 'kaleidoscope', 'ripple-rings', 'dna-helix', 'black-hole', 'code-rain', 'topography', 'fireflies', 'light-ribbons', 'low-poly-planet', 'god-rays', 'dither-gradient', 'julia-fractal', 'bar-field', 'nebula', 'truchet', 'flow-lines', 'rain-glass', 'flames', 'hex-grid', 'bubbles', 'ocean', 'plasma-ball', 'ferrofluid']

for (const fw of FRAMEWORKS) {
  test(`${fw}: Three.js shaders render, answer the pointer and keep moving`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    for (const c of THREE_SHADERS) {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await b.page.waitForFunction((c) => Number(document.querySelector(`#${c} canvas`)?.dataset.frames ?? 0) > 3, {}, c)
      const s1 = await sampleCanvas(`#${c} canvas`)
      assert.ok(s1.lit > 150, `${c} draws (${s1.lit})`)
      // Hover, then a real click: every shader answers the pointer and keeps animating.
      const r = await box(`#${c} [data-slot=${c}]`)
      await b.page.mouse.move(r.x + r.w * 0.7, r.y + r.h * 0.35, { steps: 6 })
      await b.page.mouse.down()
      await wait(350)
      await b.page.mouse.up()
      await wait(300)
      const s2 = await sampleCanvas(`#${c} canvas`)
      assert.ok(differs(s1, s2) > 20, `${c} moves (${differs(s1, s2)})`)
    }
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: UI components (alert, badge, breadcrumb, card, kbd, skeleton, select, time, clipboard, status, table, QR, context menu…)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(200)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }

    await visit('alert')
    assert.equal(await attr('#alert [data-slot=alert]', 'data-variant'), 'info')
    await pressText('#alert', 'Next tone')
    await wait(100)
    assert.equal(await attr('#alert [data-slot=alert]', 'data-variant'), 'success')
    assert.equal(await textOf('#alert [data-slot=alert-title]'), 'Heads up')

    await visit('badge')
    await pressText('#badge', 'Next variant')
    await wait(100)
    assert.equal(await attr('#badge [data-slot=badge]', 'data-variant'), 'outline')

    await visit('breadcrumb')
    assert.equal(await textOf('#breadcrumb [aria-current=page]'), 'Data table')
    assert.equal((await b.page.$$('#breadcrumb [data-slot=breadcrumb-item]')).length, 4, 'the middle folds away')
    await clickSel('#breadcrumb [data-slot=breadcrumb-ellipsis]')
    await wait(100)
    assert.equal((await b.page.$$('#breadcrumb [data-slot=breadcrumb-item]')).length, 5, 'and unfolds on click')

    await visit('card')
    assert.equal(await textOf('#card [data-slot=card-title]'), 'Upgrade to Pro')
    assert.equal(await has('#card [data-slot=card-footer]:not([data-uv-empty])'), true)

    await visit('empty')
    assert.equal(await textOf('#empty [data-slot=empty-title]'), 'No projects yet')

    await visit('kbd')
    assert.deepEqual(await b.page.$$eval('#kbd kbd', (l) => l.map((k) => k.textContent)), ['⇧', 'K'])
    await b.page.keyboard.down('Shift')
    await b.page.keyboard.press('K')
    await wait(50)
    assert.equal(await has('#kbd [data-slot=kbd-group][data-pressed]'), true, 'keys press down with the shortcut')
    await b.page.keyboard.up('Shift')

    await visit('skeleton')
    assert.equal(await has('#skeleton [data-slot=skeleton-placeholder]'), true)
    await pressText('#skeleton', 'Toggle loading')
    await wait(100)
    assert.equal(await has('#skeleton [data-slot=skeleton-content]'), true, 'content replaces the placeholder')
    assert.equal(await attr('#skeleton [data-slot=skeleton-block]', 'aria-busy'), 'false')

    await visit('native-select')
    await clickSel('#native-select select')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('Enter')
    await wait(150)
    assert.match(await lastLog(), /^Picked /)

    await visit('relative-time')
    assert.equal(await textOf('#relative-time time'), 'now')
    await pressText('#relative-time', '3 h ago')
    await wait(500)
    assert.equal(await textOf('#relative-time time'), '3 hours ago')

    await visit('clipboard')
    await clickSel('#clipboard [data-slot=clipboard-button]')
    await wait(200)
    assert.equal(await has('#clipboard [data-slot=clipboard][data-copied]'), true, 'shows it copied')
    assert.equal(await lastLog(), 'Copied “pnpm add @uiverse/react”')

    await visit('status')
    await pressText('#status', 'Next state')
    await wait(100)
    assert.equal(await textOf('#status [data-slot=status-label]'), 'Degraded')

    await visit('data-table')
    const names = () => b.page.$$eval('#data-table tbody tr', (l) => l.map((r) => r.cells[0].textContent.trim()))
    const size = await b.page.$$eval('#data-table [data-slot=data-table-sort]', (l) => l.findIndex((e) => e.textContent.includes('Size')))
    const sortButtons = await b.page.$$('#data-table [data-slot=data-table-sort]')
    const sb = await sortButtons[size].boundingBox()
    await b.page.mouse.click(sb.x + sb.width / 2, sb.y + sb.height / 2)
    await wait(700)
    assert.deepEqual(await names(), ['Dock', 'Data table', 'Swipe deck', 'Aurora', 'Globe'], 'sorted by size')
    assert.equal(await lastLog(), 'Sorted by size, ascending')
    await b.page.mouse.click(sb.x + sb.width / 2, sb.y + sb.height / 2)
    await wait(700)
    assert.deepEqual(await names(), ['Globe', 'Aurora', 'Swipe deck', 'Data table', 'Dock'], 'then reversed')
    const offsets = await b.page.$$eval('#data-table tbody tr', (l) => l.map((r) => Math.abs(new DOMMatrix(getComputedStyle(r).transform).m42)))
    assert.ok(offsets.every((o) => o < 0.5), `rows settle in place (${offsets})`)

    await visit('qr-code')
    await wait(900)
    const q = await sampleCanvas('#qr-code canvas')
    assert.ok(q.lit > 200, `QR drawn (${q.lit})`)
    await pressText('#qr-code', 'Change link')
    await wait(900)
    assert.ok(differs(q, await sampleCanvas('#qr-code canvas')) > 20, 'redraws for a new value')

    await visit('context-menu')
    const t = await box('#context-menu [data-slot=context-menu-target]')
    await b.page.mouse.click(t.x + t.w / 2, t.y + t.h / 2, { button: 'right' })
    await wait(250)
    assert.equal(await has('[data-slot=context-menu-content]'), true, 'right-click opens the menu')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('Enter')
    await wait(150)
    assert.equal(await lastLog(), 'Chose Reload')
    assert.equal(await has('[data-slot=context-menu-content]'), false, 'and closes')
    await b.page.mouse.click(t.x + 20, t.y + 20, { button: 'right' })
    await wait(250)
    await clickSel('[data-slot=context-menu-item][data-danger]')
    await wait(150)
    assert.equal(await lastLog(), 'Chose Delete')
    await b.page.mouse.click(t.x + 20, t.y + 20, { button: 'right' })
    await wait(250)
    await b.page.mouse.click(5, 5)
    await wait(150)
    assert.equal(await has('[data-slot=context-menu-content]'), false, 'clicking away closes it')

    for (const c of ['button-group', 'item', 'aspect-ratio', 'spinner', 'announcement', 'prose']) {
      await visit(c)
      assert.equal(await has(`#${c} [data-slot=${c}]`), true, `${c} renders`)
    }
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: UI components batch 2 (input group, toggle group, file tree, kanban, tour, toc, timer, code, terminal, signature, zoom, calendar, card, chat, limelight, tooltip, pins, editable, angle, data list)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(250)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const drag = async (from, to, steps = 14) => {
      await b.page.mouse.move(from.x, from.y)
      await b.page.mouse.down()
      for (let i = 1; i <= steps; i++) {
        await b.page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps)
        await wait(16)
      }
      await b.page.mouse.up()
    }

    await visit('input-group')
    await clickSel('#input-group [data-slot=input-group]')
    await b.page.keyboard.type('zed')
    await wait(150)
    assert.equal(await lastLog(), 'Address: zed', 'clicking the group focuses the field')

    await visit('toggle-group')
    await pressText('#toggle-group', 'Center')
    await wait(400)
    assert.equal(await lastLog(), 'Aligned center')
    assert.equal(await attr('#toggle-group [data-slot=toggle-group-item]:nth-of-type(2)', 'aria-pressed'), 'true')

    await visit('file-tree')
    const rows = await count('#file-tree [data-slot=file-tree-row]')
    await clickSel('#file-tree [data-slot=file-tree-row][data-id=src]')
    await wait(200)
    assert.ok((await count('#file-tree [data-slot=file-tree-row]')) > rows, 'the folder opens')
    await clickSel('#file-tree [data-slot=file-tree-row][data-id=main]')
    await wait(150)
    assert.match(await lastLog(), /^Opened .*main\.ts$/)

    await visit('kanban')
    const card = await box('#kanban [data-slot=kanban-card]')
    const cols = await b.page.$$('#kanban [data-slot=kanban-column]')
    const done = await cols[2].boundingBox()
    await drag({ x: card.x + card.w / 2, y: card.y + card.h / 2 }, { x: done.x + done.width / 2, y: done.y + done.height - 30 })
    await wait(500)
    assert.match(await lastLog(), /^Write the spec → /)
    assert.equal(await count('#kanban [data-slot=kanban-column]:nth-child(3) [data-slot=kanban-card]'), 2, 'the card lands in Done')
    assert.equal(await has('[data-slot=kanban-ghost]'), false, 'and the ghost is gone')

    await visit('tour')
    await pressText('#tour', 'Take the tour')
    await wait(400)
    assert.equal(await has('#tour [data-slot=tour-spotlight]'), true, 'spotlight on step one')
    assert.equal(await textOf('#tour [data-slot=tour-title]'), 'Search anything')
    await clickSel('#tour [data-slot=tour-next]'); await wait(350)
    await clickSel('#tour [data-slot=tour-next]'); await wait(350)
    assert.equal(await textOf('#tour [data-slot=tour-next]'), 'Done')
    await clickSel('#tour [data-slot=tour-next]'); await wait(300)
    assert.equal(await lastLog(), 'Tour finished')
    assert.equal(await has('#tour [data-slot=tour-card]'), false)

    await visit('toc')
    assert.equal(await textOf('#toc [data-slot=toc-link][aria-current]'), 'Introduction')
    await pressText('#toc', 'FAQ')
    await wait(1200)
    assert.equal(await textOf('#toc [data-slot=toc-link][aria-current]'), 'FAQ', 'scrolls there and marks it')

    await visit('timer')
    assert.equal(await textOf('#timer [data-slot=timer-text]'), '00:10')
    await clickSel('#timer [data-slot=timer-toggle]')
    await wait(1300)
    assert.notEqual(await textOf('#timer [data-slot=timer-text]'), '00:10', 'counts down')
    await pressText('#timer', 'Reset')
    await wait(150)
    assert.equal(await textOf('#timer [data-slot=timer-text]'), '00:10')

    await visit('code-block')
    assert.equal(await count('#code-block [data-slot=code-block-line][data-marked]'), 4, 'lines 6-9 are marked')
    await clickSel('#code-block [data-slot=code-block-copy]')
    await wait(200)
    assert.equal(await lastLog(), 'Copied the code')

    await visit('terminal')
    await wait(4500)
    assert.equal(await count('#terminal [data-slot=terminal-line]'), 7, 'all six lines typed, then an idle prompt')

    await visit('signature-pad')
    const pad = await box('#signature-pad canvas')
    await drag({ x: pad.x + 40, y: pad.y + pad.h / 2 }, { x: pad.x + pad.w - 40, y: pad.y + pad.h / 2 - 20 })
    await wait(150)
    assert.equal(await lastLog(), 'Signed')
    assert.ok((await sampleCanvas('#signature-pad canvas')).lit > 20, 'ink on the canvas')
    await pressText('#signature-pad', 'Clear')
    await wait(150)
    assert.equal(await lastLog(), 'Cleared')

    await visit('image-zoom')
    const img = await box('#image-zoom [data-slot=image-zoom]')
    await b.page.mouse.move(img.x + img.w / 2, img.y + img.h / 2, { steps: 6 })
    await wait(250)
    assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), true, 'the lens follows the pointer')
    await b.page.mouse.move(2, 2, { steps: 4 })
    await wait(250)
    assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), false)

    await visit('mini-calendar')
    const days = await b.page.$$('#mini-calendar [data-slot=mini-calendar-day]')
    const d = await days[4].boundingBox()
    await b.page.mouse.click(d.x + d.width / 2, d.y + d.height / 2)
    await wait(150)
    assert.match(await lastLog(), /^Picked \d{4}-\d{2}-\d{2}$/)
    assert.equal(await days[4].evaluate((e) => e.getAttribute('aria-pressed')), 'true')

    await visit('credit-card')
    await pressText('#credit-card', 'Show back')
    await wait(200)
    assert.equal(await has('#credit-card [data-slot=credit-card][data-flipped]'), true, 'flips to the back')

    await visit('chat')
    await clickSel('#chat [data-slot=chat-input]')
    await b.page.keyboard.type('Ship it')
    await b.page.keyboard.press('Enter')
    await wait(200)
    assert.equal(await lastLog(), 'You sent “Ship it”')

    await visit('limelight-nav')
    await clickSel('#limelight-nav [data-id=search]')
    await wait(500)
    assert.equal(await lastLog(), 'Went to search')
    const light = await box('#limelight-nav [data-slot=limelight-nav-light]')
    const tab = await box('#limelight-nav [data-id=search]')
    assert.ok(Math.abs(light.x + light.w / 2 - (tab.x + tab.w / 2)) < 3, 'the lamp glides over the tab')

    await visit('animated-tooltip')
    const p = await box('#animated-tooltip [data-slot=animated-tooltip-item]')
    await b.page.mouse.move(p.x + p.w / 2, p.y + p.h / 2, { steps: 5 })
    await wait(250)
    assert.match(await textOf('#animated-tooltip [data-slot=animated-tooltip-card]'), /Zernonia/)

    await visit('pin-list')
    const before = await count('#pin-list [data-slot=pin-list-item][data-pinned]')
    await clickSel('#pin-list [data-slot=pin-list-item]:not([data-pinned]) [data-slot=pin-list-pin]')
    await wait(600)
    assert.match(await lastLog(), /^Pinned /)
    assert.equal(await count('#pin-list [data-slot=pin-list-item][data-pinned]'), before + 1)

    await visit('editable')
    await clickSel('#editable [data-slot=editable-preview]')
    await wait(150)
    await b.page.keyboard.down('Control'); await b.page.keyboard.press('a'); await b.page.keyboard.up('Control')
    await b.page.keyboard.type('Launch plan')
    await b.page.keyboard.press('Enter')
    await wait(150)
    assert.equal(await lastLog(), 'Renamed to “Launch plan”')
    assert.equal(await textOf('#editable [data-slot=editable-preview]'), 'Launch plan')

    await visit('angle-slider')
    const dial = await box('#angle-slider [data-slot=angle-slider-dial]')
    const thumb = await box('#angle-slider [data-slot=angle-slider-thumb]')
    await drag({ x: thumb.x + thumb.w / 2, y: thumb.y + thumb.h / 2 }, { x: dial.x + dial.w / 2, y: dial.y + dial.h + 40 })
    await wait(150)
    assert.equal(await textOf('#angle-slider [data-slot=angle-slider-value]'), '180°', 'dragging below the centre points down')

    for (const c of ['data-list']) {
      await visit(c)
      assert.equal(await has(`#${c} [data-slot=${c}]`), true, `${c} renders`)
    }
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: media, charts, sidebar and AI components (device frame, audio, bar, line, donut, beam, sidebar, prompt, reasoning, sources)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(300)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const hover = async (sel) => { const r = await box(sel); await b.page.mouse.move(r.x + r.w / 2, r.y + r.h / 2, { steps: 4 }) }

    await visit('device-frame')
    assert.equal(await attr('#device-frame [data-slot=device-frame]', 'data-device'), 'iphone')
    await pressText('#device-frame', 'Browser')
    await wait(150)
    assert.equal(await attr('#device-frame [data-slot=device-frame]', 'data-device'), 'browser')
    assert.equal(await has('#device-frame [data-slot=device-frame-url]'), true, 'the browser shows its address bar')

    await visit('audio-player')
    await wait(300)
    await clickSel('#audio-player [data-slot=audio-player-toggle]')
    await wait(400)
    assert.equal(await lastLog(), 'Playing')
    await clickSel('#audio-player [data-slot=audio-player-toggle]')
    await wait(200)
    assert.equal(await lastLog(), 'Paused')
    await clickSel('#audio-player [data-slot=audio-player-wave]')
    await wait(200)
    const now = Number(await attr('#audio-player [data-slot=audio-player-wave]', 'aria-valuenow'))
    assert.ok(now > 35 && now < 65, `clicking the middle of the waveform seeks there (${now})`)
    await b.page.keyboard.press('End')
    await wait(150)
    assert.equal(await attr('#audio-player [data-slot=audio-player-wave]', 'aria-valuenow'), '100')

    await visit('bar-chart')
    await wait(500)
    assert.equal(await has('#bar-chart [data-slot=bar-chart][data-ready]'), true, 'bars grow in')
    assert.equal(await attr('#bar-chart [data-slot=bar-chart-col]', 'aria-label'), 'Jan: 186')
    const bar = await box('#bar-chart [data-slot=bar-chart-bar]')
    assert.ok(bar.h > 40, `the bar has height (${bar.h})`)

    await visit('line-chart')
    const plot = await box('#line-chart [data-slot=line-chart-plot]')
    await b.page.mouse.move(plot.x + plot.w / 2, plot.y + plot.h / 2, { steps: 5 })
    await wait(150)
    assert.equal(await textOf('#line-chart [data-slot=line-chart-tip] small'), 'Thu', 'the crosshair snaps to the nearest point')

    await visit('donut-chart')
    await wait(800)
    const keys = await b.page.$$('#donut-chart [data-slot=donut-chart-key]')
    const k = await keys[1].boundingBox()
    await b.page.mouse.move(k.x + k.width / 2, k.y + k.height / 2, { steps: 4 })
    await wait(150)
    assert.equal(await textOf('#donut-chart [data-slot=donut-chart-center] b'), '24%')
    assert.equal(await textOf('#donut-chart [data-slot=donut-chart-center] small'), 'Direct')

    await visit('animated-beam')
    await wait(300)
    assert.equal(await count('#animated-beam [data-slot=animated-beam-path]'), 6, 'one path per node')
    assert.ok((await attr('#animated-beam [data-slot=animated-beam-path]', 'd')).startsWith('M'), 'paths are measured')

    await visit('sidebar')
    await clickSel('#sidebar [data-slot=sidebar-link][aria-expanded]')
    await wait(400)
    assert.equal(await attr('#sidebar [data-slot=sidebar-link][aria-expanded]', 'aria-expanded'), 'true', 'the group unfolds')
    await pressText('#sidebar', 'Website')
    await wait(200)
    assert.equal(await lastLog(), 'Opened p-site')
    assert.equal(await textOf('#sidebar [data-slot=sidebar-sublink][aria-current]'), 'Website')
    await clickSel('#sidebar [data-slot=sidebar-toggle]')
    await wait(200)
    assert.equal(await has('#sidebar [data-slot=sidebar][data-collapsed]'), true, 'collapses to icons')

    await visit('prompt-input')
    assert.equal(await b.page.$eval('#prompt-input [data-slot=prompt-input-send]', (e) => e.disabled), true, 'nothing to send yet')
    await clickSel('#prompt-input [data-slot=prompt-input-field]')
    await b.page.keyboard.type('Hello')
    await b.page.keyboard.down('Shift'); await b.page.keyboard.press('Enter'); await b.page.keyboard.up('Shift')
    await b.page.keyboard.type('there')
    await b.page.keyboard.press('Enter')
    await wait(200)
    assert.equal(await lastLog(), 'Sent “Hello\nthere” to opus')
    assert.equal(await b.page.$eval('#prompt-input [data-slot=prompt-input-field]', (e) => e.value), '', 'the field clears')
    await pressText('#prompt-input', 'Toggle streaming')
    await wait(150)
    await clickSel('#prompt-input [data-slot=prompt-input-send]')
    await wait(150)
    assert.equal(await lastLog(), 'Stopped')

    await visit('reasoning')
    assert.equal(await textOf('#reasoning [data-slot=reasoning-label]'), 'Thinking…')
    await wait(1100)
    await pressText('#reasoning', 'Toggle streaming')
    await wait(1100)
    assert.match(await textOf('#reasoning [data-slot=reasoning-label]'), /^Thought for \d+ seconds?$/)
    assert.equal(await has('#reasoning [data-slot=reasoning][data-open]'), false, 'folds away when done')
    await clickSel('#reasoning [data-slot=reasoning-trigger]')
    await wait(100)
    assert.equal(await has('#reasoning [data-slot=reasoning][data-open]'), true)

    await visit('sources')
    assert.match(await textOf('#sources [data-slot=sources-trigger]'), /Used 4 sources$/)
    await clickSel('#sources [data-slot=sources-trigger]')
    await wait(300)
    assert.equal(await has('#sources [data-slot=sources][data-open]'), true)
    assert.equal(await count('#sources [data-slot=sources-link]'), 4)
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: blocks (hero, features, pricing, testimonials, CTA, FAQ, navbar, footer, logos, stats, team, contact, login)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(300)
    }
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const typeIn = async (sel, value) => { await clickSel(sel); await b.page.keyboard.type(value) }

    await visit('hero-centered')
    await wait(900)
    assert.equal(await has('#hero-centered [data-slot=hero-centered][data-visible]'), true, 'the headline rises in')
    await pressText('#hero-centered', 'Browse components')
    await wait(100)
    assert.equal(await lastLog(), 'Clicked primary')

    await visit('pricing-toggle')
    const price = () => b.page.$$eval('#pricing-toggle [data-slot=pricing-toggle-price] strong', (l) => l.map((e) => e.textContent))
    assert.deepEqual(await price(), ['$0', '$19', '$49'])
    await clickSel('#pricing-toggle [role=radio]:nth-of-type(2)')
    await wait(1000)
    assert.deepEqual(await price(), ['$0', '$182', '$470'], 'prices count to yearly')
    await pressText('#pricing-toggle', 'Get Pro')
    await wait(100)
    assert.equal(await lastLog(), 'Chose pro, yearly')

    await visit('pricing-compare')
    const cell = await b.page.$$('#pricing-compare tbody td')
    await cell[0].evaluate((e) => e.scrollIntoView({ block: 'center', inline: 'nearest' }))
    const c = await cell[0].boundingBox()
    await b.page.mouse.move(c.x + c.width / 2, c.y + c.height / 2, { steps: 4 })
    await wait(100)
    assert.ok((await count('#pricing-compare [data-hot]')) >= 6, 'the column under the pointer lights up')

    await visit('testimonials-marquee')
    assert.equal(await count('#testimonials-marquee [data-slot=testimonials-marquee-card]'), 12)
    assert.equal(await count('#testimonials-marquee [data-slot=testimonials-marquee-card][aria-hidden=true]'), 6, 'loop copies are hidden')

    await visit('cta-email')
    await typeIn('#cta-email [data-slot=cta-email-input]', 'not-an-email')
    await b.page.keyboard.press('Enter')
    await wait(500)
    assert.match(await textOf('#cta-email [data-slot=cta-email-error]'), /doesn’t look like an email/)
    await clickSel('#cta-email [data-slot=cta-email-input]')
    await b.page.keyboard.down('Control'); await b.page.keyboard.press('a'); await b.page.keyboard.up('Control')
    await b.page.keyboard.type('ada@example.com')
    await b.page.keyboard.press('Enter')
    await wait(300)
    assert.equal(await lastLog(), 'Subscribed ada@example.com')
    assert.equal(await has('#cta-email [data-slot=cta-email-done]'), true)

    await visit('faq-split')
    const qs = await b.page.$$('#faq-split [data-slot=faq-split-question]')
    const q = await qs[1].boundingBox()
    await b.page.mouse.click(q.x + q.width / 2, q.y + q.height / 2)
    await wait(200)
    assert.deepEqual(await b.page.$$eval('#faq-split [data-slot=faq-split-question]', (l) => l.map((e) => e.getAttribute('aria-expanded'))), ['false', 'true', 'false', 'false'], 'one answer at a time')

    await visit('navbar')
    await clickSel('#navbar [data-slot=navbar-burger]')
    await wait(200)
    await pressText('#navbar', 'Pricing')
    await wait(150)
    assert.equal(await lastLog(), 'Went to pricing')
    assert.equal(await textOf('#navbar [data-slot=navbar-link][aria-current]'), 'Pricing')

    await visit('logos-cycle')
    assert.equal(await count('#logos-cycle [data-slot=logos-cycle-cell]'), 6)

    await visit('stats-counters')
    await wait(2000)
    assert.deepEqual(await b.page.$$eval('#stats-counters dd span:not([data-slot=sr-only])', (l) => l.map((e) => e.textContent)), ['174+', '6', '98%', '2.4'], 'counts up to the values')

    await visit('team-grid')
    assert.equal(await count('#team-grid [data-slot=team-grid-inner]'), 4)

    await visit('contact-form')
    await pressText('#contact-form', 'Send message')
    await wait(150)
    assert.equal(await textOf('#contact-form [data-slot=contact-form-field] small'), 'Tell us your name.')
    await typeIn('#contact-form input[name=name]', 'Ada')
    await typeIn('#contact-form input[name=email]', 'ada@example.com')
    await typeIn('#contact-form textarea[name=message]', 'Hello from the tests!')
    await pressText('#contact-form', 'Send message')
    await wait(1000)
    assert.equal(await lastLog(), 'Sent by Ada')
    assert.equal(await has('#contact-form [data-slot=contact-form-sent]'), true)

    await visit('login-card')
    await pressText('#login-card', 'Sign in')
    await wait(500)
    assert.match(await textOf('#login-card [data-slot=login-card-error]'), /Check your email/)
    await typeIn('#login-card input[name=email]', 'ada@example.com')
    await typeIn('#login-card input[name=password]', 'secret123')
    await clickSel('#login-card [data-slot=login-card-reveal]')
    await wait(100)
    assert.equal(await b.page.$eval('#login-card input[name=password]', (e) => e.type), 'text', 'the password can be shown')
    await pressText('#login-card', 'Sign in')
    await wait(150)
    assert.equal(await lastLog(), 'Signing in ada@example.com')

    for (const s of ['hero-split', 'features-grid', 'features-bento', 'footer-columns']) {
      await visit(s)
      assert.equal(await has(`#${s} [data-slot=${s}]`), true, `${s} renders`)
    }
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: blocks, second set (heroes, features, stats, testimonials, pricing, FAQ, CTA, blog, changelog, integrations, banner, 404, sign-up, cookies)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
      await b.page.mouse.move(2, 2)
      await wait(300)
    }
    const all = (sel, fn = (e) => e.textContent.trim()) => b.page.$$eval(sel, (l, f) => l.map(new Function('e', `return (${f})(e)`)), fn.toString())
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const typeIn = async (sel, value) => { await clickSel(sel); await b.page.keyboard.type(value) }
    const clearField = async (sel) => { await clickSel(sel); await b.page.keyboard.down('Control'); await b.page.keyboard.press('a'); await b.page.keyboard.up('Control'); await b.page.keyboard.press('Backspace') }

    await visit('hero-terminal')
    await wait(2600)
    assert.equal(await textOf('#hero-terminal code span[aria-hidden=true]'), 'npx uiverse add pricing-toggle', 'the command types itself out')
    await clickSel('#hero-terminal [data-slot=hero-terminal-copy-button]')
    await wait(150)
    assert.equal(await lastLog(), 'Copied npx uiverse add pricing-toggle')
    assert.equal(await has('#hero-terminal [data-copied]'), true)

    await visit('hero-rotating')
    const word = () => textOf('#hero-rotating [data-slot=hero-rotating-word][data-active]')
    const first = await word()
    await wait(2600)
    assert.notEqual(await word(), first, 'the word changes')
    await pressText('#hero-rotating', 'Read the docs')
    await wait(100)
    assert.equal(await lastLog(), 'Clicked secondary')

    await visit('features-tabs')
    await clickSel('#features-tabs [role=tab]:nth-child(3)')
    await wait(200)
    assert.equal(await textOf('#features-tabs [data-slot=features-tabs-panel][data-active] h3'), 'Layout')
    await b.page.keyboard.press('ArrowDown')
    await wait(200)
    assert.equal(await textOf('#features-tabs [role=tab][aria-selected=true] strong'), 'Accessible', 'arrow keys move between tabs')
    assert.equal(await b.page.evaluate(() => document.activeElement.textContent.includes('Accessible')), true)

    await visit('features-steps')
    await wait(500)
    assert.equal(await has('#features-steps [data-slot=features-steps][data-visible]'), true)
    assert.equal(await count('#features-steps [data-slot=features-steps-item]'), 3)

    await visit('features-alternating')
    await b.page.$eval('#features-alternating [data-slot=features-alternating-row]', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(500)
    assert.ok((await count('#features-alternating [data-slot=features-alternating-row][data-visible]')) >= 1, 'rows slide in as they appear')

    await visit('logos-marquee')
    assert.equal(await count('#logos-marquee [data-slot=logos-marquee-logo][aria-hidden=true]'), await count('#logos-marquee [data-slot=logos-marquee-logo]:not([aria-hidden])'), 'the loop copy is hidden')

    await visit('stats-cards')
    await wait(2000)
    assert.deepEqual(await all('#stats-cards [data-slot=stats-cards-value] span[aria-hidden]'), ['182,400', '3,120', '4.2 kB', '98%'], 'counts up to the values')
    assert.equal(await textOf('#stats-cards [data-slot=stats-cards-card]:nth-child(3) [data-slot=stats-cards-delta] [data-slot=sr-only]'), 'Down 6.5%')

    await visit('testimonials-carousel')
    await clickSel('#testimonials-carousel [aria-label="Next quote"]')
    await wait(200)
    assert.equal(await b.page.$eval('#testimonials-carousel [data-slot=testimonials-carousel-slide][data-active]', (e) => e.getAttribute('aria-label')), '2 of 6')
    await clickSel('#testimonials-carousel [data-slot=testimonials-carousel-dot]')
    await wait(200)
    assert.equal(await b.page.$eval('#testimonials-carousel [data-slot=testimonials-carousel-slide][data-active]', (e) => e.getAttribute('aria-label')), '1 of 6')

    await visit('testimonials-grid')
    assert.equal(await count('#testimonials-grid [data-slot=testimonials-grid-card]'), 6)
    await pressText('#testimonials-grid', 'Show 3 more')
    await wait(200)
    assert.equal(await count('#testimonials-grid [data-slot=testimonials-grid-card]'), 9)

    await visit('pricing-slider')
    const cost = () => textOf('#pricing-slider [data-slot=pricing-slider-price] strong')
    assert.equal(await cost(), '$49')
    await clickSel('#pricing-slider [data-slot=pricing-slider-range]')
    await wait(800)
    assert.equal(await cost(), '$89', 'clicking the track moves there')
    await b.page.keyboard.press('ArrowRight')
    await wait(800)
    assert.equal(await cost(), '$179', 'the price counts to match')
    await pressText('#pricing-slider', 'Start free trial')
    await wait(100)
    assert.equal(await lastLog(), 'Chose 250000 for 179')

    await visit('faq-search')
    await typeIn('#faq-search [data-slot=faq-search-input]', 'pro')
    await wait(200)
    const rows = await count('#faq-search [data-slot=faq-search-item]')
    assert.ok(rows >= 1 && rows < 4, `filters (${rows})`)
    assert.ok((await count('#faq-search [data-hit]')) >= 1, 'marks the matches')
    await b.page.keyboard.type('zzz')
    await wait(200)
    assert.equal(await has('#faq-search [data-slot=faq-search-empty]'), true)
    await pressText('#faq-search [data-slot=faq-search-empty]', 'Clear search')
    await wait(200)
    assert.equal(await count('#faq-search [data-slot=faq-search-item]'), 4)

    await visit('cta-banner')
    await pressText('#cta-banner', 'Start building')
    await wait(100)
    assert.equal(await lastLog(), 'Clicked primary')

    await visit('cta-countdown')
    assert.equal(await count('#cta-countdown [data-slot=cta-countdown-digit]'), 8)
    const left = await textOf('#cta-countdown [data-slot=cta-countdown-clock] [data-slot=sr-only]')
    assert.match(left, /^Starts in 3 days, 5 hours/)
    await wait(1200)
    assert.notEqual(await textOf('#cta-countdown [data-slot=cta-countdown-clock] [data-slot=sr-only]'), left, 'it ticks')
    await pressText('#cta-countdown', 'Notify me')
    await wait(100)
    assert.equal(await lastLog(), 'Reminder set')

    await visit('blog-grid')
    assert.equal(await count('#blog-grid [data-slot=blog-grid-card]'), 6)
    await pressText('#blog-grid', 'Engineering')
    await wait(200)
    assert.equal(await count('#blog-grid [data-slot=blog-grid-card]'), 2)
    await clickSel('#blog-grid [data-slot=blog-grid-link]')
    await wait(100)
    assert.equal(await lastLog(), 'Opened p2')

    await visit('changelog-timeline')
    assert.equal(await count('#changelog-timeline [data-slot=changelog-timeline-entry]'), 3)
    await pressText('#changelog-timeline', 'Show older releases (2)')
    await wait(200)
    assert.equal(await count('#changelog-timeline [data-slot=changelog-timeline-entry]'), 5)
    await b.page.$eval('#changelog-timeline [data-slot=changelog-timeline-entry]:nth-child(2)', (e) => e.scrollIntoView({ block: 'center' }))
    await wait(400)
    assert.ok((await count('#changelog-timeline [data-passed]')) >= 1, 'the line lights releases it passes')

    await visit('integrations-grid')
    await typeIn('#integrations-grid [data-slot=integrations-grid-search]', 'fig')
    await wait(200)
    assert.deepEqual(await all('#integrations-grid h3'), ['Figma'])
    await clearField('#integrations-grid [data-slot=integrations-grid-search]')
    await pressText('#integrations-grid', 'Messaging')
    await wait(200)
    assert.deepEqual(await all('#integrations-grid h3'), ['Slack', 'Discord'])
    await clickSel('#integrations-grid [data-slot=integrations-grid-card]:nth-child(2) [data-slot=integrations-grid-connect]')
    await wait(150)
    assert.equal(await lastLog(), 'Connected discord')
    assert.equal(await b.page.$eval('#integrations-grid [data-slot=integrations-grid-card]:nth-child(2) [data-slot=integrations-grid-connect]', (e) => e.getAttribute('aria-pressed')), 'true')

    await visit('banner-announcement')
    await clickSel('#banner-announcement [data-slot=banner-announcement-link]')
    await wait(100)
    assert.equal(await lastLog(), 'Opened the announcement')
    await clickSel('#banner-announcement [data-slot=banner-announcement-close]')
    await wait(600)
    assert.equal(await lastLog(), 'Dismissed')
    assert.equal(await has('#banner-announcement [data-slot=banner-announcement-bar]'), false, 'the bar folds away')
    await pressText('#banner-announcement', 'Show it again')
    await wait(200)
    assert.equal(await has('#banner-announcement [data-slot=banner-announcement-bar]'), true)

    await visit('not-found')
    await typeIn('#not-found input[name=q]', 'tabs')
    await b.page.keyboard.press('Enter')
    await wait(100)
    assert.equal(await lastLog(), 'Searched tabs')
    await clickSel('#not-found [data-slot=not-found-links] li:nth-child(3) button')
    await wait(100)
    assert.equal(await lastLog(), 'Went to blocks')

    await visit('signup-steps')
    await pressText('#signup-steps', 'Continue')
    await wait(150)
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-error]'), 'Enter a valid email address.')
    await typeIn('#signup-steps input[name=email]', 'ada@example.com')
    await typeIn('#signup-steps input[name=password]', 'correct-horse')
    await pressText('#signup-steps', 'Continue')
    await wait(300)
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-progress] [aria-current=step]'), '2Profile')
    await pressText('#signup-steps', 'Continue')
    await wait(150)
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-error]'), 'Tell us your name.')
    await typeIn('#signup-steps input[name=name]', 'Ada Lovelace')
    await clickSel('#signup-steps [data-slot=signup-steps-chip]:nth-of-type(2) span')
    await pressText('#signup-steps', 'Continue')
    await wait(300)
    await clickSel('#signup-steps [data-slot=signup-steps-plan]:nth-child(2)')
    await pressText('#signup-steps', 'Create account')
    await wait(200)
    assert.equal(await lastLog(), 'Welcome Ada Lovelace, Designer, pro')
    assert.equal(await textOf('#signup-steps [data-slot=signup-steps-done] h3'), 'Welcome, Ada')

    await visit('cookie-consent')
    await pressText('#cookie-consent', 'Customize')
    await wait(400)
    await clickSel('#cookie-consent [data-slot=cookie-consent-kind]:nth-child(3) [role=switch]')
    await clickSel('#cookie-consent [data-slot=cookie-consent-kind]:nth-child(1) [role=switch]')
    await wait(100)
    assert.deepEqual(await all('#cookie-consent [role=switch]', (e) => e.getAttribute('aria-checked')), ['true', 'true', 'true'], 'the required kind stays on')
    await pressText('#cookie-consent', 'Save choices')
    await wait(600)
    assert.equal(await lastLog(), 'Accepted necessary, analytics, marketing')
    assert.equal(await has('#cookie-consent [data-slot=cookie-consent-saved]'), true)

    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: charts (area, column, radar, radial bar, gauge, pie, scatter, heatmap, funnel, bar list, sparkline)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
      await p.mouse.move(2, 2)
      await wait(1400)
    }
    const count = async (sel) => (await p.$$(sel)).length
    const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)
    const at = async (sel, fx = 0.5, fy = 0.5) => { const r = await box(sel); await p.mouse.move(r.x + r.w * fx, r.y + r.h * fy); await wait(250) }
    const clickAt = async (sel, fx = 0.5, fy = 0.5) => { const r = await box(sel); await p.mouse.click(r.x + r.w * fx, r.y + r.h * fy); await wait(250) }

    await visit('area-chart')
    const line = () => attr('#area-chart [data-slot=area-chart-line]', 'd')
    assert.match(await line(), /^M0\.00,\d/, 'the areas are drawn')
    await at('#area-chart [data-slot=area-chart-plot]', 0.5, 0.5)
    assert.equal(await count('#area-chart [data-slot=area-chart-tip-row]'), 3, 'the crosshair lists every series')
    const label = await textOf('#area-chart [data-slot=area-chart-tip] small')
    await clickAt('#area-chart [data-slot=area-chart-plot]', 0.5, 0.5)
    await p.keyboard.press('ArrowRight')
    await wait(200)
    assert.notEqual(await textOf('#area-chart [data-slot=area-chart-tip] small'), label, 'arrow keys move the crosshair')
    await p.mouse.move(2, 2)
    await pressText('#area-chart', 'Paid')
    await wait(900)
    assert.equal(await attr('#area-chart [data-slot=area-chart-legend-item]:nth-child(2)', 'aria-pressed'), 'false')
    assert.equal(await count('#area-chart [data-slot=area-chart-series][data-off]'), 1)
    const before = await line()
    await pressText('#area-chart', 'New data')
    await wait(1000)
    assert.notEqual(await line(), before, 'new data morphs in')

    await visit('column-chart')
    const h = await p.$eval('#column-chart [data-slot=column-chart-bar]', (e) => e.getBoundingClientRect().height)
    assert.ok(h > 10, `columns grow in (${h})`)
    await at('#column-chart [data-slot=column-chart-group]:nth-child(2)')
    assert.equal(await textOf('#column-chart [data-slot=column-chart-tip] small'), 'Q2')
    assert.equal(await count('#column-chart [data-slot=column-chart-tip-row]'), 3)
    await p.mouse.move(2, 2)
    await pressText('#column-chart', 'Stack or group')
    await wait(300)
    assert.equal(await count('#column-chart [data-slot=column-chart][data-stacked]'), 1)
    await pressText('#column-chart', 'Services')
    await wait(300)
    assert.equal(await count('#column-chart [data-slot=column-chart-bar][data-off]'), 5, 'hiding a series empties its columns')

    await visit('radar-chart')
    assert.equal(await count('#radar-chart [data-slot=radar-chart-shape]'), 2)
    await at('#radar-chart [data-slot=radar-chart-plot]', 0.5, 0.08)
    assert.equal(await textOf('#radar-chart [data-slot=radar-chart-tip] small'), 'Speed', 'the axis under the pointer')
    await p.mouse.move(2, 2)
    await pressText('#radar-chart', 'Industry')
    await wait(200)
    assert.equal(await count('#radar-chart [data-slot=radar-chart-shape][data-off]'), 1)

    await visit('radial-bar-chart')
    assert.equal(await textOf('#radial-bar-chart [data-slot=radial-bar-chart-center] b'), '71%')
    await at('#radial-bar-chart [data-slot=radial-bar-chart-entry]')
    assert.equal(await textOf('#radial-bar-chart [data-slot=radial-bar-chart-center] b'), '82%', 'pointing at an entry shows its share')
    assert.equal(await count('#radial-bar-chart [data-slot=radial-bar-chart-ring][data-dim]'), 3)

    await visit('gauge-chart')
    assert.equal(await attr('#gauge-chart [role=meter]', 'aria-valuenow'), '72')
    await wait(800)
    assert.equal(await textOf('#gauge-chart [data-slot=gauge-chart-readout] b'), '72', 'the number counts to the value')
    await pressText('#gauge-chart', 'New value')
    await wait(200)
    assert.notEqual(await attr('#gauge-chart [role=meter]', 'aria-valuenow'), '72')

    await visit('pie-chart')
    assert.equal(await count('#pie-chart [data-slot=pie-chart-slice]'), 5)
    await at('#pie-chart [data-slot=pie-chart-entry]', 0.5, 0.5)
    await at('#pie-chart li:nth-child(2) [data-slot=pie-chart-entry]')
    assert.equal(await textOf('#pie-chart [data-slot=pie-chart-tip] b'), '25%', 'the slice comes out with its share')
    assert.equal(await count('#pie-chart [data-slot=pie-chart-slice][data-active]'), 1)

    await visit('scatter-chart')
    await wait(400)
    assert.equal(await count('#scatter-chart [data-slot=scatter-chart-dot][data-on]'), 28, 'every point pops in')
    await pressText('#scatter-chart', 'Lost')
    await wait(200)
    assert.ok((await count('#scatter-chart [data-slot=scatter-chart-dot][data-on]')) < 28, 'hiding a series fades its points')
    await clickAt('#scatter-chart [data-slot=scatter-chart-plot]', 0.01, 0.99)
    await p.keyboard.press('Home')
    await wait(150)
    assert.match(await textOf('#scatter-chart [data-slot=scatter-chart-tip]'), /Days to close/, 'the keyboard reads the points')

    await visit('heatmap-chart')
    assert.equal(await count('#heatmap-chart [data-slot=heatmap-chart-cell]'), 183, 'half a year, from the Sunday before the first day')
    assert.equal(await count('#heatmap-chart [data-slot=heatmap-chart][data-shown]'), 1)
    await clickAt('#heatmap-chart [data-slot=heatmap-chart-cell]:nth-child(10)')
    const day = await textOf('#heatmap-chart [data-slot=heatmap-chart-tip] small')
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.notEqual(await textOf('#heatmap-chart [data-slot=heatmap-chart-tip] small'), day, 'arrow keys move a week')

    await visit('funnel-chart')
    assert.equal(await count('#funnel-chart [data-slot=funnel-chart-stage]'), 5)
    assert.match(await textOf('#funnel-chart [data-slot=funnel-chart-stage]:nth-child(2) [data-slot=funnel-chart-step]'), /36\.8%\s*continue/)
    const w = await p.$eval('#funnel-chart [data-slot=funnel-chart-stage]:nth-child(2) [data-slot=funnel-chart-bar]', (e) => e.getBoundingClientRect().width / e.parentElement.getBoundingClientRect().width)
    assert.ok(w > 0.3 && w < 0.42, `bars are as wide as their share (${w})`)

    await visit('bar-list')
    assert.equal(await count('#bar-list [data-slot=bar-list-row]'), 5)
    await pressText('#bar-list', 'Show all 8')
    await wait(200)
    assert.equal(await count('#bar-list [data-slot=bar-list-row]'), 8)

    await visit('sparkline')
    assert.equal(await attr('#sparkline [data-slot=sparkline]', 'aria-label'), 'Signups this week: up from 12 to 28')
    assert.equal(await attr('#sparkline [data-slot=sparkline]', 'data-tone'), 'up')

    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: dashboard blocks (KPIs, revenue, traffic)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
      await p.mouse.move(2, 2)
      await wait(1600)
    }
    const count = async (sel) => (await p.$$(sel)).length
    const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)

    await visit('dashboard-kpis')
    assert.equal(await count('#dashboard-kpis [data-slot=dashboard-kpis-card]'), 4)
    assert.equal(await textOf('#dashboard-kpis [data-slot=dashboard-kpis-card]:first-child [data-slot=dashboard-kpis-value] [aria-hidden]'), '$48,210', 'the number counts up to its value')
    assert.equal(await count('#dashboard-kpis [data-slot=sparkline]'), 4)
    assert.match(await textOf('#dashboard-kpis [data-slot=dashboard-kpis-card]:nth-child(3) [data-slot=dashboard-delta]'), /down 0\.6%/)

    await visit('dashboard-revenue')
    const area = () => attr('#dashboard-revenue [data-slot=area-chart-line]', 'd')
    const before = await area()
    await pressText('#dashboard-revenue', '12M')
    await wait(1400)
    assert.equal(await attr('#dashboard-revenue [data-slot=dashboard-range]:nth-child(3)', 'aria-pressed'), 'true')
    assert.equal(await textOf('#dashboard-revenue [data-slot=dashboard-total] b'), '$1,824,000', 'the total counts to the new range')
    assert.notEqual(await area(), before, 'the area chart morphs to the new rows')
    assert.equal(await count('#dashboard-revenue [data-slot=area-chart-label]'), 12)
    assert.match(await p.$eval('#log', (e) => e.textContent), /Showing 12m/)

    await visit('dashboard-traffic')
    assert.equal(await count('#dashboard-traffic [data-slot=column-chart-group]'), 7, 'a column per day')
    await pressText('#dashboard-traffic', 'Sources')
    await wait(600)
    assert.equal(await attr('#dashboard-traffic [role=tab]:nth-child(2)', 'aria-selected'), 'true')
    assert.match(await textOf('#dashboard-traffic [data-slot=bar-list-row]'), /Google/)
    await p.keyboard.press('ArrowRight')
    await wait(500)
    assert.equal(await attr('#dashboard-traffic [role=tab]:nth-child(3)', 'aria-selected'), 'true', 'arrow keys move between tabs')
    assert.match(await textOf('#dashboard-traffic [data-slot=bar-list-row]'), /United States/)

    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: product blocks (hero with the app, feature showcase, product bento)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'start' }))
      await p.mouse.move(2, 2)
      await wait(2200)
    }
    const count = async (sel) => (await p.$$(sel)).length
    const textOf = (sel) => p.$eval(sel, (e) => e.textContent.trim())
    const attr = (sel, a) => p.$eval(sel, (e, a) => e.getAttribute(a), a)

    await visit('hero-product')
    assert.equal(await textOf('#hero-product [data-slot=hero-product-mark]'), 'coffee gets cold', 'the phrase is marked')
    assert.equal((await textOf('#hero-product h1')).replace(/\s+/g, ' '), 'Get paid before the coffee gets cold')
    assert.equal(await count('#hero-product [data-slot=app-row]:not([data-head])'), 5)
    assert.equal(await textOf('#hero-product [data-slot=app-row]:nth-child(2) [data-slot=app-lead] i'), 'HO')
    assert.equal(await attr('#hero-product [data-slot=app-window]', 'aria-hidden'), 'true')
    await pressText('#hero-product', 'Start a free month')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Clicked primary/)

    await visit('features-showcase')
    assert.equal(await count('#features-showcase [role=tab]'), 4)
    assert.equal(await count('#features-showcase [data-slot=features-showcase-screen][data-side=here]'), 1)
    const tab = await rect('#features-showcase [role=tab]:nth-child(3)')
    await p.mouse.click(tab.x + tab.w / 2, tab.y + tab.h / 2)
    await wait(700)
    assert.equal(await attr('#features-showcase [role=tab]:nth-child(3)', 'aria-selected'), 'true')
    assert.match(await textOf('#features-showcase [data-side=here] [data-slot=app-head]'), /Clients/)
    assert.equal(await count('#features-showcase [data-slot=features-showcase-screen][data-side=before]'), 2, 'earlier screens wait above')
    await p.keyboard.press('ArrowDown')
    await wait(600)
    assert.equal(await attr('#features-showcase [role=tab]:nth-child(4)', 'aria-selected'), 'true', 'arrow keys move between features')
    assert.equal(await count('#features-showcase [data-side=here] [data-slot=app-stat]'), 3)

    await visit('bento-product')
    assert.equal(await count('#bento-product [data-slot=bento-product-card]'), 4)
    assert.equal(await textOf('#bento-product [data-kind=metric] b'), '$42,915', 'the number counts up')
    assert.equal(await textOf('#bento-product [data-slot=bento-product-query] span'), 'invoice marlow', 'the palette types its query')
    assert.equal(await count('#bento-product [data-kind=bars] [data-slot=bento-product-bars] span'), 10)
    assert.equal(await count('#bento-product [data-kind=activity] [data-slot=bento-product-line]'), 3)

    assert.deepEqual(b.errors, [])
  })
}

const TEMPLATES = { 'saas-landing': [11, 'light'], 'developer-tool': [10, 'dark'], 'product-launch': [9, 'light'], company: [7, 'light'], 'blog-and-changelog': [5, 'dark'], 'auth-pages': [4, 'light'], 'analytics-dashboard': [3, 'dark'] }
for (const fw of FRAMEWORKS) {
  test(`${fw}: templates carry their brand (scheme, accent, sections, app layout)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const p = b.page
    for (const [slug, [sections, scheme]] of Object.entries(TEMPLATES)) {
      await p.goto(b.url(`components.html?fw=${fw}&c=${slug}`))
      await p.waitForSelector('body[data-ready]')
      await p.waitForSelector(`#${slug} main[data-template="${slug}"]`)
      await wait(400)
      const r = await p.$eval(`#${slug} main[data-template]`, (m) => ({
        scheme: m.dataset.uvScheme,
        sections: m.querySelectorAll('[data-slot="template-section"]').length,
        aside: !!m.querySelector('[data-slot="template-aside"]'),
        primary: getComputedStyle(m).getPropertyValue('--ui-primary'),
        colorScheme: getComputedStyle(m).colorScheme,
      }))
      assert.equal(r.scheme, scheme, `${slug} is ${scheme}`)
      assert.equal(r.colorScheme, scheme)
      assert.equal(r.sections, slug === 'analytics-dashboard' ? sections : sections, `${slug} has its sections`)
      assert.match(r.primary, /oklch/, `${slug} sets its accent`)
      assert.equal(r.aside, slug === 'analytics-dashboard')
    }
    assert.deepEqual(b.errors, [])
  })
}
