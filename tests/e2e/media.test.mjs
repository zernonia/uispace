// Photo editor, media upload and flip counter in all six frameworks, with a real mouse, keyboard and files.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'

import.meta.glob([
  '../../packages/core/src/components/{photo-editor,photo-render,media-upload,media-send,media-film,media-capture,flip-counter,number-scrubber,masonry}.ts',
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
  writeFileSync(join(dir, 'notes.zip'), 'PK')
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
    const { p, visit, at, tap, tapText, count, text, texts, attr, focused, clean } = kit(b, fw)
    const ids = () => p.$$eval(S('media-upload-item'), (l) => l.map((e) => e.dataset.id))
    const names = () => texts(S('media-upload-name'))
    const notes = () => texts(`${S('media-upload-about')} small`)
    const pick = async (...files) => { const [c] = await Promise.all([p.waitForFileChooser(), tap(S('media-upload-browse'), 0, 0)]); await c.accept(files.map((f) => join(dir, f))) }
    const doneOf = (n) => p.waitForFunction((n) => document.querySelectorAll('[data-status="done"]').length === n, { timeout: 12000 }, n)
    const on = (name) => p.$$eval(S('media-upload-item'), (l, n) => l.find((e) => e.textContent.includes(n))?.dataset.id, name)
    await visit('media-upload', 1600)
    assert.equal(await count(S('media-upload-item')), 4)
    assert.equal(await count(S('media-upload-tick')), 4)
    assert.ok((await count('[data-tinted]')) >= 2, 'a head takes its picture’s colour')
    assert.ok((await attr(`${S('media-upload-wave')} path`, 'd')).length > 200, 'the sound is drawn')
    assert.match(await text(S('media-upload-page')), /^Handover/)

    // Playing: one at a time, and it can be moved through.
    const film = () => p.$eval('[data-id="m-2"] video', (v) => ({ paused: v.paused, at: v.currentTime, muted: v.muted }))
    await tap('[aria-label="Play north-shore.mp4"]', 0, 700)
    assert.ok(!(await film()).paused && (await film()).at > 0.2, 'the film plays')
    assert.ok((await film()).muted, 'without sound until asked')
    await tap('[aria-label="Unmute north-shore.mp4"]'); assert.ok(!(await film()).muted)
    await tap('[aria-label="Play bells-at-six.mp3"]', 0, 500)
    assert.ok((await film()).paused, 'the film stops when the sound starts')
    const [sx, sy] = await at(`[data-id="m-3"] ${S('media-upload-seek')}`)
    await p.mouse.click(sx, sy); await wait(250)
    const heard = await p.$eval('[data-id="m-3"] audio', (a) => a.currentTime)
    assert.ok(heard > 5 && heard < 9, `half way (${heard})`)
    await tap('[aria-label="Pause bells-at-six.mp3"]')

    // Cutting a film: two handles, and a new file.
    await tap('[aria-label="Cut north-shore.mp4"]')
    assert.equal(await p.evaluate(() => document.activeElement.dataset.cut), 'a')
    await p.keyboard.down('Shift'); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await p.keyboard.up('Shift')
    const [hx, hy] = await at('[data-cut="b"]'), wide = await p.$eval(S('media-upload-track'), (e) => e.getBoundingClientRect().width)
    await p.mouse.move(hx, hy); await p.mouse.down(); await p.mouse.move(hx - (wide * 3.4) / 8, hy, { steps: 6 }); await p.mouse.up(); await wait(150)
    assert.equal(await attr('[data-cut="a"]', 'aria-valuenow'), '3')
    const end = Number(await attr('[data-cut="b"]', 'aria-valuenow'))
    assert.ok(end > 4.2 && end < 5.2, `the end follows the pointer (${end})`)
    await tapText(`${S('media-upload-cut')} button`, 'Done', 0)
    await p.waitForFunction(() => /^Cutting/.test(document.querySelector('[data-id="m-2"] small').textContent), { timeout: 4000 })
    await doneOf(4)
    await wait(400)
    const cut = await p.$eval('[data-id="m-2"] video', async (v) => { if (v.duration === Infinity) { v.currentTime = 1e7; await new Promise((r) => { v.ontimeupdate = r }) } return [v.src.startsWith('blob:'), v.duration] })
    assert.ok(cut[0] && Math.abs(cut[1] - (end - 3)) < 0.8, `the new film is as long as the cut (${cut[1]} for ${end - 3})`)

    // New files: shown at once, made smaller, refused with a reason.
    await pick('boat.jpg', 'notes.zip')
    await p.waitForSelector(S('media-upload-ring'))
    await doneOf(5)
    assert.ok((await notes()).includes('ZIP files don’t go here'))
    assert.equal(await p.$$eval(`${S('media-upload-picture')} img`, (l) => l.find((x) => x.src.startsWith('blob:')).naturalWidth), 2400)
    await tap('[aria-label="Remove notes.zip"]', 0, 300)
    assert.equal(await count(S('media-upload-item')), 5)
    await tapText(`${S('media-upload-undo')} button`, 'Undo', 400)
    assert.equal((await names()).at(-1), 'notes.zip', 'undo brings it back where it was')
    await tap('[aria-label="Remove notes.zip"]', 0, 300)

    // Order: tiles of different heights, by hand and by key.
    const from = await at(`[data-id="m-1"] ${S('media-upload-name')}`), to = await at(`[data-id="m-3"] ${S('media-upload-name')}`)
    await p.mouse.move(...from); await p.mouse.down()
    for (let i = 1; i <= 14; i++) { await p.mouse.move(from[0] + ((to[0] - from[0]) * i) / 14, from[1] + ((to[1] - from[1]) * i) / 14); await wait(16) }
    await wait(320)
    const held = await p.$eval(`[data-id="m-1"] ${S('media-upload-name')}`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    assert.ok(Math.hypot(held[0] - to[0], held[1] - to[1]) < 14, `the card is under the pointer (${held} for ${to})`)
    await p.mouse.up(); await wait(700)
    assert.ok((await ids()).indexOf('m-1') > 0, `it has moved (${await ids()})`)
    const was = (await ids()).indexOf('m-1')
    await p.focus(`[data-id="m-1"] ${S('media-upload-card')}`)
    await p.keyboard.down('Alt'); await p.keyboard.press('ArrowLeft'); await p.keyboard.up('Alt'); await wait(400)
    assert.equal((await ids()).indexOf('m-1'), was - 1)
    assert.equal(await focused(), 'media-upload-card', 'the moved file keeps focus')

    // The editor.
    await tap('[aria-label="Edit boat.jpg"]', 0, 0)
    await p.waitForSelector(`${S('media-upload-editor')} ${S('photo-editor')}[data-ready]`); await wait(400)
    assert.equal(await focused(), 'photo-editor-stage')
    await p.keyboard.press('Escape'); await wait(200)
    assert.equal(await count(S('media-upload-editor')), 0)
    assert.equal(await p.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Edit boat.jpg')
    await tap('[aria-label="Edit boat.jpg"]', 0, 0)
    await p.waitForSelector(`${S('media-upload-editor')} ${S('photo-editor')}[data-ready]`); await wait(400)
    await tap('[aria-label="Mirror"]', 0, 500)
    await tap(`${S('photo-editor-bar')} [data-variant="solid"]`, 0, 0)
    await p.waitForSelector(S('media-upload-ring'))
    const pic = await p.$$eval(`${S('media-upload-picture')} img`, async (l) => { const i = l.find((x) => x.src.startsWith('blob:')); await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 2; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 2, 2); return [i.naturalWidth, x.getImageData(0, 0, 1, 1).data[0] > 150] })
    assert.deepEqual(pic, [2400, true], 'mirrored: orange is on the left now')
    await doneOf(5)

    // Made on the spot: a photo, a film, a voice, and something from an address.
    await tapText(S('media-upload-source'), 'Camera', 0)
    await p.waitForSelector(`${S('media-upload-shutter')}:not([disabled])`)
    await p.waitForFunction(() => document.querySelector('[data-slot="media-upload-live"]').videoWidth > 0)
    await tap(S('media-upload-shutter'), 0, 300)
    assert.equal(await count(S('media-upload-capture')), 0)
    assert.match((await names()).at(-1), /^Photo .+\.jpg$/)
    await tapText(S('media-upload-source'), 'Camera', 0)
    await p.waitForSelector(`${S('media-upload-shutter')}:not([disabled])`)
    await tapText(`${S('media-upload-capture')} ${S('segmented-control-item')}`, 'Film', 500)
    await p.waitForSelector(`${S('media-upload-shutter')}[data-film]:not([disabled])`)
    await tap(S('media-upload-shutter'), 0, 1600)
    assert.match(await text(S('media-upload-clock')), /0:01/)
    await tap(S('media-upload-shutter'), 0, 500)
    assert.match((await names()).at(-1), /^Film .+\.(mp4|webm)$/)
    await tapText(S('media-upload-source'), 'Voice', 1500)
    assert.equal(await count(S('media-upload-levels')), 1)
    await tap(S('media-upload-shutter'), 0, 500)
    assert.match((await names()).at(-1), /^Voice .+\.(m4a|webm)$/)
    await tapText(S('media-upload-source'), 'Voice', 600)
    await p.keyboard.press('Escape'); await wait(200)
    assert.equal(await count(S('media-upload-capture')), 0)
    assert.equal(await count(S('media-upload-item')), 8, 'closing keeps nothing')
    await tapText(S('media-upload-source'), 'Link', 200)
    assert.equal(await focused(), 'media-upload-address')
    await p.keyboard.type(b.url('nowhere.png').replace('nowhere', 'components.html?')); await p.keyboard.press('Enter'); await wait(500)
    assert.equal(await text(S('media-upload-problem')), 'Nothing could be fetched from there')
    await p.$eval(S('media-upload-address'), (e) => { e.value = '/demo/fuji.jpg' })
    await p.focus(S('media-upload-address')); await p.keyboard.press('Enter'); await wait(700)
    assert.equal((await names()).at(-1), 'fuji.jpg')
    await doneOf(9)

    for (const look of ['Grid', 'List', 'Cards']) { await tapText('#media-upload button', look, 700); assert.equal(await count(S('media-upload-item')), 9) }
    clean('media upload')

    // Waits for Upload, can be renamed, loses its connection once and tries again; stops and goes on.
    await visit('media-upload--list')
    await pick('boat.jpg', 'notes.txt'); await wait(700)
    await tap('[aria-label="Rename boat.jpg"]', 0, 150)
    await p.keyboard.type('the boat'); await p.keyboard.press('Enter'); await wait(200)
    assert.ok((await names()).includes('the boat.jpg'))
    await tapText(`${S('media-upload-foot')} button`, 'Upload 2 files', 1050)
    assert.ok((await notes()).includes('The connection dropped. Trying again'))
    await p.waitForSelector(`${S('media-upload-ring')}`)
    assert.match(await text(`${S('media-upload-total')} span`), /^0 of 2 up/)
    await wait(1300)
    await tapText(`${S('media-upload-total')} button`, 'Pause', 200)
    assert.equal(await count('[data-status="uploading"]'), 0)
    await wait(500)
    assert.equal(await count('[data-status="uploading"]'), 0, 'it stays stopped')
    await tapText(`${S('media-upload-total')} button`, 'Resume', 0)
    await doneOf(4)
    clean('list')

    await visit('media-upload--one')
    await pick('boat.jpg'); await doneOf(1)
    assert.deepEqual(await names(), ['boat.webp'])
    assert.deepEqual(await p.$eval(`${S('media-upload-picture')} img`, (i) => [i.naturalWidth, i.naturalHeight]), [1024, 1024])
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
    // Days go once there are none left, so on 31 December there are three groups.
    const [s, m, h, d = 0] = (await p.$$eval(S('flip-counter-group'), (l) => l.map((g) => [...g.querySelectorAll('[data-slot="flip-counter-top"]')].map((e) => e.dataset.char).join('')))).map(Number).reverse()
    assert.ok(Math.abs(d * 86400 + h * 3600 + m * 60 + s - left) <= 2, 'it says what is left')
    clean('countdown')
  })
}

/** The controller on its own in a page, for what no demo shows. */
const alone = async () => {
  const { build } = await import(createRequire(new URL('../../apps/playground/package.json', import.meta.url)).resolve('vite'))
  const out = await build({ configFile: false, logLevel: 'error', build: { write: false, minify: false, lib: { entry: fileURLToPath(new URL('../../packages/core/dist/components/media-upload.js', import.meta.url)), formats: ['iife'], name: 'media' } } })
  const p = b.page
  await p.goto(b.url('components.html?fw=react&c=kbd'))
  await p.addScriptTag({ content: [out].flat()[0].output[0].code + ';window.media = media' })
  return p
}
test('uploads: rules, retries, results and what is kept', async () => {
  const p = await alone()
  const got = await p.evaluate(async () => {
    const { createMediaUpload, UploadError } = window.media, tick = (ms) => new Promise((r) => setTimeout(r, ms)), out = {}
    const file = (name, size = 1000, type = 'text/plain') => new File([new Uint8Array(size)], name, { type, lastModified: 1 })
    const make = (o) => { const c = createMediaUpload(o); c.mount(document.body.appendChild(document.createElement('div'))); return c }
    const status = (c) => c.getState().files.map((f) => `${f.name}: ${f.status}${f.status === 'refused' ? `, ${f.note}` : ''}`)
    const rules = make({ limits: { noRepeats: true, totalMb: 0.005, minMb: 0.0005, name: /^[a-z]+\./ }, check: (f) => (f.name.startsWith('no') ? 'Not this one' : undefined), maxFiles: 3 })
    await rules.add([file('a.txt'), file('a.txt'), file('big.txt', 4500), file('tiny.txt', 10), file('Bad.txt'), file('no.txt'), file('b.txt'), file('c.txt'), file('d.txt')])
    out.rules = status(rules); out.problem = rules.getState().problem

    let calls = 0
    const results = []
    const flaky = make({ send: async (f) => { calls++; if (f.name === 'full.txt') throw new UploadError('Your storage is full', false); if (calls < 3) throw new Error('Busy'); return { id: f.name } }, retries: 3, onUploaded: (e) => results.push(e.result) })
    await flaky.add(file('a.txt')); await tick(4200)
    out.flaky = [status(flaky), results, calls]
    await flaky.add(file('full.txt')); await tick(100)
    out.full = [status(flaky).at(-1), flaky.getState().files.at(-1).note]

    // Taken out for good: the server is told, but only once Undo has passed.
    const told = [], gone = make({ files: [{ id: 'x', name: 'x.txt', size: 1, type: 'text/plain', status: 'done' }, { id: 'y', name: 'y.txt', size: 1, type: 'text/plain', status: 'done' }], unsend: (f) => told.push(f.id) })
    gone.remove('x'); gone.undo(); gone.remove('y'); out.early = [...told]; gone.remove('x'); out.told = [...told]

    const kept = make({ keep: 'test' }); await kept.add(file('later.txt')); await tick(500); kept.destroy()
    const back = make({ keep: 'test' }); await tick(500); out.back = status(back); back.clear(); await tick(400)
    out.after = status(make({ keep: 'test' }))

    // An address, a data URL, a canvas; at most two at a time.
    let now = 0, most = 0
    const many = make({ atOnce: 2, send: async () => { now++; most = Math.max(most, now); await tick(60); now-- } })
    const c = document.createElement('canvas'); c.width = c.height = 4
    await many.add(['data:text/plain,hi', c, new Blob(['x'], { type: 'text/csv' }), file('d.txt')]); await tick(600)
    out.many = [many.getState().files.map((f) => f.name), most, many.getState().files.every((f) => f.status === 'done')]
    return out
  })
  assert.deepEqual(got.rules, ['a.txt: ready', 'a.txt: refused, Already here', 'big.txt: refused, Together over 5 KB', 'tiny.txt: refused, Under 1 KB', 'Bad.txt: refused, This name can’t be used', 'no.txt: refused, Not this one', 'b.txt: ready', 'c.txt: ready'])
  assert.equal(got.problem, 'Only 3 files fit')
  assert.deepEqual(got.flaky, [['a.txt: done'], [{ id: 'a.txt' }], 3])
  assert.deepEqual(got.full, ['full.txt: failed', 'Your storage is full'])
  assert.deepEqual(got.early, []); assert.deepEqual(got.told, ['y'])
  assert.deepEqual(got.back, ['later.txt: ready']); assert.deepEqual(got.after, [])
  assert.deepEqual(got.many, [['file.txt', 'file.png', 'file.csv', 'd.txt'], 2, true])
})

test('uploads: a form post, a signed address, and pieces that carry on', async () => {
  // A small server: takes posts and puts, and speaks tus, turning the second piece away once.
  const saved = new Map(), seen = []
  let hangUp = true
  const server = createServer((q, a) => {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*', 'Access-Control-Expose-Headers': '*' }, parts = []
    if (q.method === 'OPTIONS') { a.writeHead(204, cors).end(); return }
    q.on('data', (d) => parts.push(d))
    q.on('error', () => {})
    q.on('end', () => {
      const body = Buffer.concat(parts)
      seen.push(`${q.method} ${q.url} ${q.headers['upload-offset'] ?? ''}`.trim())
      if (q.url === '/full') a.writeHead(422, cors).end('{"message":"Your storage is full"}')
      else if (q.url === '/form') a.writeHead(200, cors).end(JSON.stringify({ bytes: body.length, named: body.includes('filename="a.bin"'), album: body.includes('album') }))
      else if (q.method === 'PUT') { saved.set(q.url, body); a.writeHead(200, cors).end() }
      else if (q.method === 'POST') { saved.set('/tus/1', Buffer.alloc(0)); a.writeHead(201, { ...cors, Location: '/tus/1' }).end() }
      else if (q.method === 'HEAD') a.writeHead(200, { ...cors, 'Upload-Offset': String(saved.get('/tus/1').length) }).end()
      else {
        assert.equal(Number(q.headers['upload-offset']), saved.get('/tus/1').length, 'each piece starts where the last ended')
        if (hangUp && saved.get('/tus/1').length) { hangUp = false; a.writeHead(503, cors).end(); return }
        saved.set('/tus/1', Buffer.concat([saved.get('/tus/1'), body])); a.writeHead(204, { ...cors, 'Upload-Offset': String(saved.get('/tus/1').length) }).end()
      }
    })
  })
  await new Promise((r) => server.listen(0, r))
  const at = `http://localhost:${server.address().port}`, p = await alone()
  const got = await p.evaluate(async (at) => {
    const { postFile, putFile, tusFile, createMediaUpload } = window.media, bytes = new Uint8Array(250_000).map((_, i) => i % 251), file = new File([bytes], 'a.bin', { lastModified: 5 }), info = () => { const seen = []; return { id: 'x', signal: new AbortController().signal, progress: (v) => seen.push(v), seen } }
    const one = info(), form = await postFile(`${at}/form`, { fields: { album: '12' } })(file, one)
    const full = await postFile(`${at}/full`)(file, info()).catch((e) => [e.message, e.again])
    const put = await putFile(async (f) => `${at}/put/${f.name}?signature=1`)(file, info())
    // Through the component: one piece is turned away, and the next try carries on.
    const c = createMediaUpload({ send: tusFile(`${at}/tus`, { chunkMb: 0.1 }) }); c.mount(document.createElement('div'))
    await c.add(file)
    await new Promise((r) => setTimeout(r, 2200))
    const f = c.getState().files[0]
    return { form, reached: one.seen.at(-1) > 0.9, full, put, tus: [f.status, f.note], left: Object.keys(localStorage).filter((k) => k.startsWith('us-tus')) }
  }, at)
  server.close()
  assert.ok(got.form.bytes > 250_000 && got.form.named && got.form.album); assert.ok(got.reached)
  assert.deepEqual(got.full, ['Your storage is full', false])
  assert.equal(got.put, `${at}/put/a.bin`)
  assert.equal(got.tus[0], 'done', got.tus[1])
  assert.ok(saved.get('/tus/1').equals(saved.get('/put/a.bin?signature=1')), 'the pieces make the same file')
  assert.ok(seen.includes('HEAD /tus/1'), 'it asked how far it had got')
  assert.deepEqual(seen.filter((x) => x === 'PATCH /tus/1 0').length, 1, 'nothing was sent twice')
  assert.deepEqual(got.left, [])
})
