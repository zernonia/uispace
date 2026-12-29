// Focus looks the same on every field and control: a field turns its border to the primary and
// grows a soft 3px halo, a control gets a 2px ring, and both animate in.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { FRAMEWORKS } from './shared.mjs'

import.meta.glob(['../../packages/theme/src/{tokens,controls,focus,ui,ui-4,craft,extras}.css', '../../apps/playground/src/components/demos.css'])

let b
beforeAll(async () => { b = await startBrowser(); await b.page.setViewport({ width: 1100, height: 900 }) })
afterAll(() => b.close())

// component, what to focus, what carries the look
const FIELDS = [
  ['otp-input', 'input', '[data-slot="otp-input-slot"][data-active]'],
  ['token-input', '[contenteditable]', '[data-slot="token-input-editor"]'],
  ['masked-input', 'input', '[data-slot="masked-input"]'],
  ['native-select', 'select', '[data-slot="native-select-field"]'],
  ['number-scrubber', 'input', '[data-slot="number-scrubber-field"]'],
  ['shortcut-list', 'input', '[data-slot="shortcut-list-search"]'],
]
const read = (at, seen) => b.page.evaluate(async (at, seen) => {
  const probe = document.createElement('i')
  probe.style.color = 'var(--ui-primary)'
  const e = document.querySelector(`.frame ${at}`)
  e.after(probe)
  const primary = getComputedStyle(probe).color
  probe.remove()
  const s = getComputedStyle(e)
  return { primary, border: s.borderTopColor, width: s.outlineWidth, offset: s.outlineOffset, ring: s.outlineColor, name: s.animationName, seen }
}, at, seen)
const open = async (fw, c) => {
  await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
  await b.page.waitForSelector('body[data-ready]')
  await wait(400)
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: fields share one focus look`, async () => {
    for (const [c, field, at] of FIELDS) {
      await open(fw, c)
      await b.page.focus(`.frame ${field}`)
      await wait(500)
      const s = await read(at)
      assert.equal(s.name, 'us-focus-field', `${c}: the halo animates`)
      assert.equal(s.width, '3px', `${c}: halo width`)
      assert.equal(s.border, s.primary, `${c}: border is the primary`)
    }
  })
}

test('a slider thumb and a tree row draw one ring', async () => {
  await open('react', 'slider')
  await b.page.keyboard.press('Tab')
  await b.page.evaluate(() => document.querySelector('.frame [data-slot="slider-thumb"] input').focus({ focusVisible: true }))
  await wait(400)
  const thumb = await read('[data-slot="slider-thumb"]')
  assert.equal(thumb.width, '2px')
  assert.equal(thumb.ring, thumb.primary)
  await open('react', 'tree')
  await b.page.evaluate(() => document.querySelector('.frame [data-slot="tree-item"]').focus({ focusVisible: true }))
  await wait(400)
  assert.equal(await b.page.$eval('.frame [data-slot="tree-item"]', (e) => getComputedStyle(e).outlineStyle), 'none')
  assert.equal((await read('[data-slot="tree-label"]')).width, '2px')
})
