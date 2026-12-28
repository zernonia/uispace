// Photo editor, media upload and flip counter in all six frameworks, with a real mouse, keyboard and files.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'

import.meta.glob([
  '../../packages/core/src/components/{photo-editor,photo-render,media-upload,flip-counter,number-scrubber,masonry}.ts',
  '../../registry/{photo-editor,media-upload,flip-counter}/*.spec.mjs',
  '../../packages/theme/src/media.css',
  '../../apps/playground/src/animated/items-media.ts',
])

let b, dir
beforeAll(async () => {
  b = ctx.b = await startBrowser()
  await b.page.setViewport({ width: 1200, height: 900 })
  dir = mkdtempSync(join(tmpdir(), 'us-media-'))
  await b.page.goto(b.url('components.html?fw=react&c=kbd'))
  // A real photo, made in the browser: a blue half and an orange half.
  const data = await b.page.evaluate(() => { const c = document.createElement('canvas'); c.width = 3000; c.height = 2000; const x = c.getContext('2d'); x.fillStyle = '#2255cc'; x.fillRect(0, 0, 1500, 2000); x.fillStyle = '#ee8822'; x.fillRect(1500, 0, 1500, 2000); return c.toDataURL('image/jpeg', 0.95).split(',')[1] })
  writeFileSync(join(dir, 'boat.jpg'), Buffer.from(data, 'base64'))
  writeFileSync(join(dir, 'notes.txt'), 'hello')
})
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: photo editor`, async () => {
    const { p, visit, at, tap, tapText, drag, count, attr, text, log, clean } = kit(b, fw)
    const ready = () => p.waitForSelector(`${S('photo-editor')}[data-ready]`)
    const tool = (name) => tap(`[data-part="photo-editor-pens"] [aria-label="${name}"]`)
    const tab = (name) => tapText(`[data-part="photo-editor-tabs"] ${S('segmented-control-item')}`, name, 700)
    const done = async () => { await tap(`${S('photo-editor-bar')} [data-variant="solid"]`); await p.waitForFunction(() => /\d+ × \d+/.test(document.querySelector('#log').textContent), { timeout: 8000 }); return (await log()).match(/(\d+) × (\d+)/g).at(-1).split(' × ').map(Number) }
    const frame = () => p.$eval(S('photo-editor-frame'), (e) => { const r = e.getBoundingClientRect(); return [r.width, r.height] })
    await visit('photo-editor')
    await ready()
    assert.deepEqual(await done(), [1800, 1200], 'untouched, it is the whole photo')
    const whole = await frame()
    await drag('[data-grip="se"]', -120, -60, { after: 200 })
    const cut = await frame()
    assert.ok(Math.abs(whole[0] - cut[0] - 120) < 3 && Math.abs(whole[1] - cut[1] - 60) < 3, `the corner follows the pointer (${cut})`)
    await tapText(`[data-part="photo-editor-shapes"] ${S('radio')}`, '1:1', 900)
    const square = await frame()
    assert.ok(Math.abs(square[0] - square[1]) < 1.5, 'a square is square')
    await drag('[data-grip="e"]', -60, 0, { after: 200 })
    const smaller = await frame()
    assert.ok(smaller[0] < square[0] - 20 && Math.abs(smaller[0] - smaller[1]) < 1.5, 'and stays so when an edge is pulled')
    await tap('[aria-label="Turn left"]', 0, 700)
    await tap('[aria-label="Undo"]')
    await drag(S('number-scrubber-ruler'), 45, 0)
    assert.match(await p.$eval(`${S('photo-editor')} ${S('number-scrubber-input')}`, (e) => e.value), /^-\d+°$/)
    await tapText(S('photo-editor-link'), 'Reset', 500)
    assert.deepEqual((await frame()).map(Math.round), whole.map(Math.round))
    await p.focus('[data-grip="nw"]')
    await p.keyboard.down('Shift'); await p.keyboard.press('ArrowRight'); await p.keyboard.up('Shift'); await wait(150)
    assert.ok((await frame())[0] < whole[0] - 15, 'arrow keys move a corner')
    await tap('[aria-label="Undo"]')

    await tab('Filter')
    assert.equal(await count('canvas[data-filter]'), 9)
    const drawn = await p.$$eval('canvas[data-filter]', (l) => l.map((c) => [...c.getContext('2d').getImageData(56, 90, 1, 1).data].join()))
    assert.ok(new Set(drawn).size > 6, 'each filter shows itself')
    await tap('canvas[data-filter="mono"]')
    const grey = await p.$eval(S('photo-editor-canvas'), (c) => { const d = c.getContext('2d').getImageData(c.width / 2, c.height / 2, 1, 1).data; return Math.max(d[0], d[1], d[2]) - Math.min(d[0], d[1], d[2]) })
    assert.ok(grey <= 2, 'the photo is grey')
    await tab('Adjust')
    await tapText(`[data-part="photo-editor-kinds"] ${S('radio')}`, 'Contrast')
    await drag(S('number-scrubber-ruler'), -60, 0)
    assert.equal(await count(S('photo-editor-dot')), 1, 'what was changed has a dot')

    await tab('Draw')
    const [x, y] = await at(S('photo-editor-stage'))
    const pull = async (a, z) => { await p.mouse.move(x + a[0], y + a[1]); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(x + a[0] + ((z[0] - a[0]) * i) / 8, y + a[1] + ((z[1] - a[1]) * i) / 8); await p.mouse.up(); await wait(200) }
    await tool('Hide')
    await pull([-60, -30], [40, 30])
    assert.equal(await count(S('photo-editor-pick')), 1)
    await tool('Arrow')
    await pull([-160, 60], [-80, 30])
    assert.equal(await count('[data-grip="z"]'), 1, 'an arrow has two ends')
    await tool('Text')
    await p.mouse.click(x + 100, y - 60); await wait(250)
    await p.keyboard.type('Quay'); await wait(150)
    assert.equal(await p.$eval(S('photo-editor-words'), (e) => e.value), 'Quay', 'the words are ready to be typed over')
    await p.keyboard.press('Enter'); await wait(150)
    const spot = () => p.$eval(S('photo-editor'), (e) => parseFloat(getComputedStyle(e).getPropertyValue('--mx')))
    const was = await spot()
    await p.keyboard.press('ArrowRight'); await wait(100)
    assert.ok(Math.abs((await spot()) - was - 4) < 1, 'an arrow key nudges it')
    await p.keyboard.press('Delete'); await wait(150)
    assert.equal(await count(S('photo-editor-pick')), 0)
    await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control'); await wait(200)
    assert.deepEqual(await done(), [1800, 1200])
    clean('photo editor')
  })

  test(`${fw}: media upload`, async () => {
    const { p, visit, at, tap, count, texts, focused, clean } = kit(b, fw)
    const ids = () => p.$$eval(S('media-upload-item'), (l) => l.map((e) => e.dataset.id))
    const names = () => texts(`${S('media-upload-about')} b`)
    const pick = async (...files) => { const [c] = await Promise.all([p.waitForFileChooser(), tap(S('media-upload-browse'))]); await c.accept(files.map((f) => join(dir, f))) }
    await visit('media-upload')
    assert.equal(await count(S('media-upload-item')), 5)
    await pick('boat.jpg', 'notes.txt')
    await p.waitForSelector('[data-status="uploading"]')
    assert.equal(await count(S('media-upload-ring')), 1)
    assert.deepEqual((await names()).slice(-2), ['boat.jpg', 'notes.txt'])
    assert.equal((await texts(`${S('media-upload-about')} small`)).at(-1), 'TXT files don’t go here')
    await p.waitForFunction(() => document.querySelectorAll('[data-status="done"]').length === 5, { timeout: 9000 })
    await tap('[aria-label="Remove notes.txt"]', 0, 400)
    await tap('[aria-label="Remove winter-berth.jpg"]', 0, 500)
    assert.equal(await count(S('media-upload-item')), 5)

    const from = await at(`[data-id="m-1"] ${S('media-upload-picture')}`), to = await at(`[data-id="m-3"] ${S('media-upload-picture')}`)
    await p.mouse.move(...from); await p.mouse.down()
    for (let i = 1; i <= 12; i++) { await p.mouse.move(from[0] + ((to[0] - from[0]) * i) / 12, from[1] + ((to[1] - from[1]) * i) / 12); await wait(16) }
    await wait(60)
    const held = await p.$eval(`[data-id="m-1"] ${S('media-upload-picture')}`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    assert.ok(Math.hypot(held[0] - to[0], held[1] - to[1]) < 12, `the card is under the pointer (${held} for ${to})`)
    await p.mouse.up(); await wait(600)
    assert.deepEqual((await ids()).slice(0, 3), ['m-2', 'm-3', 'm-1'])
    await p.focus(`[data-id="m-1"] ${S('media-upload-card')}`)
    await p.keyboard.down('Alt'); await p.keyboard.press('ArrowLeft'); await p.keyboard.up('Alt'); await wait(400)
    assert.deepEqual((await ids()).slice(0, 3), ['m-2', 'm-1', 'm-3'])
    assert.equal(await focused(), 'media-upload-card', 'the moved file keeps focus')

    await tap('[aria-label="Edit boat.jpg"]', 0, 0)
    await p.waitForSelector(`${S('media-upload-editor')} ${S('photo-editor')}[data-ready]`)
    await wait(400)
    assert.equal(await focused(), 'photo-editor-stage')
    await p.keyboard.press('Escape'); await wait(200)
    assert.equal(await count(S('media-upload-editor')), 0)
    assert.equal(await p.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Edit boat.jpg')
    await tap('[aria-label="Edit boat.jpg"]', 0, 0)
    await p.waitForSelector(`${S('media-upload-editor')} ${S('photo-editor')}[data-ready]`)
    await wait(400)
    await tap('[aria-label="Mirror"]', 0, 500)
    await tap(`${S('photo-editor-bar')} [data-variant="solid"]`, 0, 0)
    await p.waitForSelector('[data-status="uploading"]')
    // Made smaller on the way in (2400), and mirrored: orange is on the left now.
    const pic = await p.$$eval(`${S('media-upload-picture')} img`, async (l) => { const i = l.find((x) => x.src.startsWith('blob:')); await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 2, 2); return [i.naturalWidth, x.getImageData(0, 0, 1, 1).data[0] > 150] })
    assert.deepEqual(pic, [2400, true])
    clean('media upload')

    await visit('media-upload--list')
    await pick('boat.jpg'); await wait(500)
    await tap(`${S('media-upload')} > [data-slot="button"], ${S('media-upload')} [data-variant="solid"]`, 0, 1300)
    assert.ok((await texts(`${S('media-upload-about')} small`)).includes('The connection dropped'))
    await tap('[aria-label="Try boat.jpg again"]', 0, 0)
    await p.waitForFunction(() => document.querySelectorAll('[data-status="done"]').length === 4, { timeout: 9000 })
    clean('list')

    await visit('media-upload--one')
    await pick('boat.jpg'); await wait(500)
    assert.equal(await count(S('media-upload-item')), 1)
    clean('one')
  })

  test(`${fw}: flip counter`, async () => {
    const { p, visit, tapText, text, clean } = kit(b, fw)
    const shown = () => p.$$eval(S('flip-counter-cell'), (l) => l.map((e) => { const [a, z] = e.children; return a.dataset.char === z.dataset.char ? a.dataset.char : `${a.dataset.char}/${z.dataset.char}` }).join(''))
    const flying = () => p.$$eval(S('flip-counter-leaf'), (l) => l.filter((e) => getComputedStyle(e).visibility === 'visible').length)
    await visit('flip-counter', 2400)
    assert.equal(await shown(), '18460', 'it has counted up to the number')
    assert.equal(await text(`${S('flip-counter')} [data-slot="sr-only"]`), 'Raised so far: €18,460')
    await tapText('#flip-counter button', 'Give €250', 250)
    assert.ok((await flying()) >= 4, 'several cards are in the air')
    await wait(1600)
    assert.equal(await shown(), '18710'); assert.equal(await flying(), 0)
    await tapText('#flip-counter button', 'Start again', 1900)
    assert.equal(await shown(), '18460', 'and back')
    // Pressed again before it is done.
    for (let i = 0; i < 3; i++) await tapText('#flip-counter button', 'Give €5', 120)
    await wait(1500)
    assert.equal(await shown(), '18475')
    clean('flip counter')

    await visit('flip-counter--countdown', 1500)
    const left = await p.evaluate(() => { const s = Math.ceil((new Date(new Date().getFullYear() + 1, 0, 1) - Date.now()) / 1000); return s })
    const [d, h, m, s] = (await p.$$eval(S('flip-counter-group'), (l) => l.map((g) => [...g.querySelectorAll('[data-slot="flip-counter-top"]')].map((e) => e.dataset.char).join('')))).map(Number)
    assert.ok(Math.abs(d * 86400 + h * 3600 + m * 60 + s - left) <= 2, 'it says what is left')
    clean('countdown')
  })
}
