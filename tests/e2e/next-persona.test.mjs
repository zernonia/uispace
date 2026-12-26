// Persona and the persona group, in all six frameworks with a real mouse.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'

import.meta.glob([
  '../../packages/core/src/persona/*.ts',
  '../../packages/core/src/components/{persona,persona-group}.ts',
  '../../registry/{persona,persona-group}/*.spec.mjs',
  '../../packages/theme/src/persona.css',
  '../../apps/playground/src/animated/items-next.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1200, height: 900 }) })
afterAll(() => b.close())

test('persona: a picture without a browser, the same every time', async () => {
  const { personaSvg, buildPersona, addPersonaStyles } = await import('../../packages/core/dist/components/persona.js')
  const styles = Object.values(await import('../../packages/core/dist/persona/styles.js')).filter((s) => s.art)
  assert.equal(styles.length, 13)
  for (const variant of styles) {
    const one = personaSvg({ name: 'Maya', variant })
    assert.equal(one, personaSvg({ name: ' maya ', variant }), `${variant.name}: case and outer spaces don't matter`)
    assert.notEqual(one, personaSvg({ name: 'Tom', variant }), `${variant.name}: another name, another picture`)
    assert.doesNotMatch(one, /NaN|undefined|Infinity/, variant.name)
    const { knobs } = buildPersona({ name: 'Maya', variant })
    assert.ok(Object.keys(knobs).length >= 2, `${variant.name} has settings`)
    // Every value a trait lists can be drawn.
    for (const [k, v] of Object.entries(knobs)) for (const x of v.list ?? [v.min, v.max]) assert.doesNotMatch(personaSvg({ name: 'Maya', variant, traits: { [k]: x } }), /NaN|undefined/, `${variant.name} ${k}=${x}`)
  }
  addPersonaStyles(...styles)
  assert.equal(personaSvg({ name: 'Maya', variant: 'orb' }), personaSvg({ name: 'Maya', variant: styles.find((s) => s.name === 'orb') }))
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: persona`, async () => {
    const { p, visit, at, tap, tapText, hover, count, attr, log, focused, clean } = kit(b, fw)
    const pic = S('persona-picture')
    const canvas = `#persona ${S('persona-canvas')}`
    const until = async (fn, what, ms = 4000) => { const t = Date.now(); while (!(await fn())) { assert.ok(Date.now() - t < ms, `${fw}: ${what}`); await wait(60) } }
    const shot = () => p.$eval(canvas, (c) => c.toDataURL().slice(-4000))
    const button = '#persona button'

    await visit('persona')
    assert.equal(await attr(pic, 'alt'), 'Kenji Mori')
    const first = await attr(pic, 'src')
    assert.match(first, /^data:image\/svg\+xml,/)
    await hover(S('persona'))
    await until(() => count(canvas), 'it wakes under the pointer')
    const [x, y] = await at(S('persona'))
    const one = await shot()
    await p.mouse.move(x - 70, y - 60, { steps: 6 })
    await wait(300)
    assert.notEqual(await shot(), one, 'it follows the pointer')
    await p.mouse.move(2, 2)
    await wait(4300) // the pointer is forgotten after four seconds
    await until(async () => !(await count(canvas)) || (await wait(300), !(await count(canvas))), 'and goes back to a picture', 6000)

    // A move plays once, says so, and can be played again.
    for (let i = 0; i < 2; i++) {
      await tapText(button, 'Hop', 350)
      await until(async () => /That was a hop/.test(await log()), 'the hop ends')
      await p.$eval('#log', (e) => { e.textContent = '' })
    }
    await tapText(button, 'Think', 200)
    assert.equal(await attr(pic, 'alt'), 'Kenji Mori, thinking')
    assert.equal(await attr(S('persona'), 'data-status'), 'thinking')
    const think = await shot()
    await wait(300)
    assert.notEqual(await shot(), think, 'thinking keeps it moving')
    await tapText(button, 'Think', 200)
    await tapText(button, 'Someone else', 200)
    assert.equal(await attr(pic, 'alt'), 'Maya Lindqvist')
    assert.notEqual(await attr(pic, 'src'), first)
    clean('persona')

    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await visit('persona')
    await hover(S('persona'))
    await wait(300)
    assert.equal(await count(canvas), 0, 'reduced motion keeps the still picture')
    const calm = await attr(pic, 'src')
    await tapText(button, 'Think', 200)
    assert.notEqual(await attr(pic, 'src'), calm, 'which still shows the status')
    await p.emulateMediaFeatures([])

    await visit('persona-group')
    const item = S('persona-group-item')
    assert.equal(await count(item), 8)
    const speaker = () => p.$$eval(item, (l) => l.findIndex((e) => 'speaking' in e.dataset))
    assert.equal(await speaker(), 1)
    assert.equal(await attr(item, 'aria-label', 1), 'Ines, talking')
    assert.equal(await attr(item, 'aria-label', 6), 'Noah, away')
    await until(async () => (await count(`#persona-group ${S('persona-canvas')}`)) > 3, 'the room turns to the speaker')
    await tap(item, 4, 300)
    assert.equal(await speaker(), 4)
    assert.match(await log(), /Hugo.* has the floor/)
    await p.keyboard.press('Tab')
    await p.keyboard.press('Enter')
    await wait(250)
    assert.equal(await focused(), 'persona-group-item')
    assert.equal(await speaker(), 5, 'the keyboard gives the floor too')
    await tapText('#persona-group button', 'Quiet')
    assert.equal(await speaker(), -1)
    clean('persona group')
  })
}
