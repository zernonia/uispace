// @uispace/sound: which cue a press on a real component gives, the same in all six frameworks,
// and silence for anything that isn't uispace. The page is the playground's; the package is added
// to it as an app would add it, once, knowing nothing of the components.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, centerOf } from './shared.mjs'

import.meta.glob([
  '../../packages/sound/src/*.ts',
  '../../packages/core/src/components/toaster.ts',
  '../../registry/toaster/toaster.spec.mjs',
  '../../registry/toggle-group/toggle-group.spec.mjs',
])

let b, script
beforeAll(async () => {
  b = ctx.b = await startBrowser()
  const out = await build({ entryPoints: [new URL('../../packages/sound/src/index.ts', import.meta.url).pathname], bundle: true, format: 'iife', globalName: 'Sound', write: false })
  script = out.outputFiles[0].text
})
afterAll(() => b.close())

const open = async (fw, only) => {
  b.errors.length = 0
  await b.page.goto(b.url(`components.html?fw=${fw}&c=${only}`))
  await b.page.waitForSelector('body[data-ready]')
  await b.page.addScriptTag({ content: script })
  await b.page.evaluate(() => { window.heard = []; window.sound = Sound.createSound({ onPlay: (e) => heard.push(e.cue) }) })
}
/** What is heard after a real click on the i-th match. */
const press = async (sel, i = 0, ms = 500) => {
  await b.page.$$eval(sel, (l, i) => l[i].scrollIntoView({ block: 'center' }), i)
  await wait(120)
  await b.page.evaluate(() => { heard.length = 0 })
  await b.page.mouse.click(...(await centerOf(sel, i)))
  await wait(ms)
  return b.page.evaluate(() => heard.join(' '))
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: a press on a component plays its cue`, async () => {
    await open(fw, 'switch,dialog,tabs,button')
    assert.equal(await press('#switch [role=switch]'), 'on')
    assert.equal(await press('#switch [role=switch]'), 'off')
    assert.equal(await press('#tabs [role=tab]', 1), 'step')
    assert.equal(await press('#button button'), 'tap')
    assert.equal(await press('#dialog button'), 'open')
    await b.page.evaluate(() => { heard.length = 0 })
    await b.page.keyboard.press('Escape')
    await wait(500)
    assert.equal(await b.page.evaluate(() => heard.join(' ')), 'close')
    assert.deepEqual(b.errors, [])
  })

  test(`${fw}: a slider ticks as it is dragged, higher as it rises`, async () => {
    await open(fw, 'slider')
    const [x, y] = await centerOf('#slider [role=slider], #slider input[type=range]')
    await b.page.mouse.move(x, y)
    await b.page.mouse.down()
    await b.page.mouse.move(x + 80, y, { steps: 20 })
    await b.page.mouse.up()
    await wait(100)
    const heard = await b.page.evaluate(() => heard)
    assert.ok(heard.length > 2 && heard.every((c) => c === 'tick'), `heard ${heard}`)
  })

  test(`${fw}: each toast has the sound of its type, and an icon`, async () => {
    await open(fw, 'toaster')
    const cues = []
    for (let i = 0; i < 4; i++) cues.push(await press('#toaster .toast-demo [data-slot=controls] button'))
    assert.deepEqual(cues, ['info', 'success', 'warning', 'error'])
    const types = await b.page.$$eval('#toaster [data-slot=toaster-toast]', (l) => l.map((e) => e.dataset.type ?? ''))
    assert.deepEqual(types, ['error', 'warning', 'success', ''])
    const icon = await b.page.$eval('#toaster [data-slot=toaster-toast][data-type=error]', (e) => getComputedStyle(e, '::before').maskImage)
    assert.ok(icon.startsWith('url('), 'the error toast has an icon')
    assert.deepEqual(b.errors, [])
  })
}

test('only uispace is heard, and data-sound has the last word', async () => {
  await open('react', 'switch,toggle-group')
  await b.page.evaluate(() => {
    const box = document.createElement('div')
    box.id = 'others'
    box.innerHTML = '<button type="button">Plain</button> <input type="checkbox"> <button type="button" role="switch" aria-checked="false">Own switch</button> <button type="button" role="switch" data-slot="switch" data-state="unchecked" aria-checked="false">shadcn switch</button>'
    for (const s of box.querySelectorAll('[role=switch]')) s.addEventListener('click', () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true')))
    document.body.prepend(box)
  })
  for (let i = 0; i < 4; i++) assert.equal(await press('#others > *', i, 200), '', `control ${i} is silent`)
  assert.notEqual(await press('#toggle-group button', 1), '')

  await b.page.$eval('#switch', (e) => { e.dataset.sound = 'off' })
  assert.equal(await press('#switch [role=switch]'), '')
  await b.page.$eval('#switch', (e) => { e.dataset.sound = 'success' })
  assert.equal(await press('#switch [role=switch]'), 'success')

  // A change nobody made is silent; so is everything after destroy().
  await wait(700)
  await b.page.evaluate(() => { heard.length = 0; document.querySelector('#toggle-group button').setAttribute('aria-pressed', 'mixed') })
  await wait(100)
  assert.equal(await b.page.evaluate(() => heard.join()), '')
  await b.page.evaluate(() => sound.destroy())
  assert.equal(await press('#switch [role=switch]'), '')
})

test('every cue of every pack makes a sound that stays under full scale and ends', async () => {
  await open('web', 'button')
  const bad = await b.page.evaluate(async () => {
    const bad = []
    for (const [name, pack] of Object.entries(Sound.packs)) for (const cue of Sound.CUES) {
      const ctx = new OfflineAudioContext(1, 44100 * 1.6, 44100)
      Sound.render(ctx, pack.room ? Sound.room(ctx, ctx.destination, pack.room) : ctx.destination, pack[cue], 0)
      const d = (await ctx.startRendering()).getChannelData(0)
      const peak = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
      const tail = d.subarray(44100 * 1.3).reduce((m, v) => Math.max(m, Math.abs(v)), 0)
      if (peak < 0.03 || peak > 0.95 || tail > 0.01) bad.push(`${name} ${cue}: peak ${peak.toFixed(2)}, tail ${tail.toFixed(3)}`)
    }
    return bad
  })
  assert.deepEqual(bad, [])
})
