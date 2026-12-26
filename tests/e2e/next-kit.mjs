// Shared by the tests of the 0.4 components: one page per component, driven by a real mouse.
import assert from 'node:assert/strict'
import { wait } from './helpers.mjs'

export const S = (s) => `[data-slot="${s}"]`
export const kit = (b, fw) => {
  const p = b.page
  const visit = async (c, ms = 700) => {
    b.errors.length = 0
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
    await p.mouse.move(2, 2)
    await wait(ms)
  }
  const at = async (sel, i = 0) => {
    const c = await p.$$eval(sel, (l, i) => {
      const e = l[i]
      if (!e) return null
      e.scrollIntoView({ block: 'nearest' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    }, i)
    assert.ok(c, `nothing matches ${sel} [${i}]`)
    return c
  }
  const tap = async (sel, i = 0, ms = 300) => { await p.mouse.click(...(await at(sel, i))); await wait(ms) }
  const tapText = async (sel, text, ms = 300) => {
    const i = await p.$$eval(sel, (l, t) => l.findIndex((e) => e.textContent.trim() === t), text)
    assert.ok(i >= 0, `no "${text}" in ${sel}`)
    await tap(sel, i, ms)
  }
  return {
    p, visit, at, tap, tapText,
    hover: async (sel, i = 0) => p.mouse.move(...(await at(sel, i))),
    drag: async (sel, dx, dy, { i = 0, steps = 10, ms = 12, after = 900 } = {}) => {
      const [x, y] = await at(sel, i)
      await p.mouse.move(x, y)
      await p.mouse.down()
      for (let n = 1; n <= steps; n++) { await p.mouse.move(x + (dx * n) / steps, y + (dy * n) / steps); await wait(ms) }
      await p.mouse.up()
      await wait(after)
    },
    count: async (sel) => (await p.$$(sel)).length,
    texts: (sel) => p.$$eval(sel, (l) => l.map((e) => e.textContent.trim())),
    text: (sel) => p.$eval(sel, (e) => e.textContent.trim()),
    val: (sel) => p.$eval(sel, (e) => e.value),
    attr: (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i),
    log: () => p.$eval('#log', (e) => e.textContent),
    focused: () => p.evaluate(() => document.activeElement?.dataset.slot ?? document.activeElement?.dataset.part ?? document.activeElement?.tagName),
    all: async () => { await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control') },
    clean: (what) => assert.deepEqual(b.errors, [], `${fw}: ${what} logs no errors`),
  }
}
