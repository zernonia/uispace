// Utilities (useMagicKeys, useHotkey, useElementSize, useLocalStorage, useSpring, useMediaQuery,
// useDark, useNow) through every framework's wrapper, with real keys and a real mouse.
import { describe, test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { FRAMEWORKS, startBrowser, wait } from './helpers.mjs'

import.meta.glob(['../../packages/core/src/utils/*.ts', '../../packages/{react,vue,solid,angular}/src/utils.ts', '../../packages/svelte/src/utils.svelte.ts', '../../packages/web/src/index.ts', '../../apps/playground/src/utils/**/*'])

let b
beforeAll(async () => {
  b = await startBrowser()
  await b.page.setViewport({ width: 900, height: 700 })
  await b.page.goto(b.url('utils.html'), { waitUntil: 'networkidle0' })
  await b.page.evaluate(() => localStorage.clear())
})
afterAll(() => b.close())

const out = (k) => b.page.$eval(`[data-out="${k}"]`, (e) => e.textContent.trim())
const act = async (k) => {
  const r = await b.page.$eval(`[data-act="${k}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
  await b.page.mouse.click(...r)
}
const until = async (fn, ms = 2000) => {
  const end = Date.now() + ms
  while (Date.now() < end) { if (await fn()) return true; await wait(50) }
  return false
}

for (const fw of FRAMEWORKS.map((f) => (f === 'web' ? 'wc' : f))) {
  describe(fw, () => {
    beforeAll(async () => {
      await b.page.evaluate(() => { localStorage.clear(); document.documentElement.removeAttribute('data-us-scheme') })
      await b.page.evaluate((f) => window.__show(f), fw)
      await wait(500)
      b.errors.length = 0
    })

    test('now ticks', async () => {
      // A Date has no fields Object.keys sees: each tick must still count as a change.
      assert.ok(await until(async () => Number(await out('now')) > 0), 'now starts')
      const first = Number(await out('now'))
      assert.ok(await until(async () => Number(await out('now')) > first, 1500), 'and moves on')
    })

    test('element size and media query read the page', async () => {
      assert.ok(await until(async () => (await out('width')) === '214'), `width is ${await out('width')}`)
      assert.equal(await out('wide'), 'yes')
      await b.page.setViewport({ width: 500, height: 700 })
      assert.ok(await until(async () => (await out('wide')) === 'no'), 'the query follows the viewport')
      await b.page.setViewport({ width: 900, height: 700 })
    })

    test('magic keys hold a chord, hotkey fires once per press', async () => {
      await b.page.mouse.click(600, 650)
      await b.page.keyboard.down('Shift')
      await b.page.keyboard.down('KeyA')
      assert.ok(await until(async () => (await out('keys')) === 'shift+a'), `keys: ${await out('keys')}`)
      await b.page.keyboard.up('KeyA')
      await b.page.keyboard.up('Shift')
      assert.ok(await until(async () => (await out('keys')) === ''))
      await b.page.keyboard.down('Control'); await b.page.keyboard.press('KeyK'); await b.page.keyboard.up('Control')
      assert.ok(await until(async () => (await out('hotkey')) === '1'), `hotkey: ${await out('hotkey')}`)
      await b.page.keyboard.press('KeyK')
      await wait(100)
      assert.equal(await out('hotkey'), '1', 'k alone is not mod+k')
    })

    test('local storage counts and remembers', async () => {
      await act('count'); await act('count')
      assert.ok(await until(async () => (await b.page.$eval('[data-act="count"]', (e) => e.textContent.trim())) === '2'))
      assert.equal(await b.page.evaluate(() => localStorage.getItem('ud-count')), '2')
    })

    test('spring travels to its target', async () => {
      await act('spring')
      await wait(80)
      const mid = Number(await out('spring'))
      assert.ok(mid > 0 && mid < 100, `on its way: ${mid}`)
      assert.ok(await until(async () => (await out('spring')) === '100'), 'arrives')
    })

    test('dark toggles data-us-scheme on <html>', async () => {
      const before = await out('dark')
      await act('dark')
      assert.ok(await until(async () => (await out('dark')) !== before))
      const attr = await b.page.evaluate(() => document.documentElement.getAttribute('data-us-scheme'))
      assert.equal(attr, before === 'true' ? 'light' : 'dark')
      assert.equal(await b.page.evaluate(() => localStorage.getItem('ud-scheme')), attr)
      assert.deepEqual(b.errors, [])
    })
  })
}
