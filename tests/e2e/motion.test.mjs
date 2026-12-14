// Motion core through every adapter: springs, exit animations, sibling reflow, shared layout.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { FRAMEWORKS, startBrowser, wait } from './helpers.mjs'

// What these tests exercise, so `vitest run --changed` picks them when it changes.
import.meta.glob(['../../packages/core/src/{motion,layout,physics,follow,store}.ts', '../../apps/playground/src/shared/data.ts'])

let b
beforeAll(async () => {
  b = await startBrowser()
  await b.page.goto(b.url('index.html'), { waitUntil: 'networkidle0' })
  await wait(1500)
})
afterAll(() => b.close())

const rotation = (c) => b.page.$eval(`#${c} .blob`, (e) => Number(e.style.transform.match(/rotate\(([-\d.]+)/)?.[1] ?? 0))
const notes = (c) => b.page.$$eval(`#${c} .note`, (l) => l.map((n) => ({
  text: n.querySelector('span')?.textContent,
  absolute: getComputedStyle(n).position === 'absolute',
  opacity: Number(n.style.opacity || 1),
})))

for (const c of FRAMEWORKS) {
  test(`${c}: spring rotate settles at 180deg`, async () => {
    await b.page.$$eval(`#${c} .panel:nth-child(1) .row button`, (l) => l[0].click())
    await wait(1600)
    assert.ok(Math.abs((await rotation(c)) - 180) < 0.5)
  })

  test(`${c}: rapid real-mouse dismissals leave no ghosts`, async () => {
    for (let i = 0; i < 2; i++) { await (await b.page.$(`#${c} .panel:nth-child(2) .row button`)).click(); await wait(80) }
    await wait(700)
    for (let i = 0; i < 4; i++) {
      const xs = await b.page.$$(`#${c} .note:not([style*="absolute"]) .x`)
      await xs[i % 2 ? xs.length - 1 : 0].click() // real mousemove + down + up
      await wait(70)
    }
    await wait(1300)
    const left = await notes(c)
    assert.equal(left.length, 1, 'one notification left')
    assert.ok(left.every((n) => !n.absolute && n.opacity > 0.99), 'nothing stuck mid-exit')
  })

  test(`${c}: siblings slide up when a toast exits`, async () => {
    await (await b.page.$(`#${c} .panel:nth-child(2) .row button`)).click()
    await (await b.page.$(`#${c} .panel:nth-child(2) .row button`)).click()
    await wait(900)
    const tops = () => b.page.$$eval(`#${c} .note`, (l) => {
      const top = l[0].parentElement.getBoundingClientRect().top
      return l.filter((n) => getComputedStyle(n).position !== 'absolute').map((n) => Math.round(n.getBoundingClientRect().top - top))
    })
    const before = await tops()
    await (await b.page.$(`#${c} .note .x`)).click()
    await wait(60)
    const mid = await tops()
    await wait(900)
    const end = await tops()
    assert.equal(end.length, before.length - 1)
    assert.ok(mid[0] > end[0] + 3, `first remaining toast still sliding up at 60ms (${mid[0]} vs ${end[0]})`)
    assert.deepEqual(end, before.slice(0, end.length))
  })

  test(`${c}: shared layout morphs card to sheet and back`, async () => {
    await b.page.$$eval(`#${c} .card`, (l) => l[1].click())
    await wait(120)
    const mid = await b.page.$eval(`#${c} .sheet`, (e) => e.getBoundingClientRect().width)
    await wait(1500)
    const open = await b.page.$eval(`#${c} .sheet`, (e) => e.getBoundingClientRect().width)
    assert.ok(mid < open - 20, `sheet still growing at 120ms (${mid} < ${open})`)
    await b.page.$eval(`#${c} .sheet .close`, (e) => e.click())
    await wait(1600)
    assert.equal(await b.page.$$eval(`#${c} .card`, (l) => l.length), 3)
    assert.equal(await b.page.$(`#${c} .sheet`), null)
  })
}

test('no console errors or warnings', () => {
  assert.deepEqual(b.errors, [])
})

// Reduced motion: Motion's springs and tweens land at once instead of animating.
test('reduced motion: Motion lands at once in every framework', async () => {
  await b.page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  try {
    for (const c of FRAMEWORKS) {
      const before = await rotation(c)
      await b.page.$$eval(`#${c} .panel:nth-child(1) .row button`, (l) => l[0].click())
      await wait(120)
      const after = await rotation(c)
      assert.ok(Math.abs(Math.abs(after - before) - 180) < 0.5, `${c}: turned the full 180deg within 120ms (${before} → ${after})`)
    }
  } finally {
    await b.page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }])
  }
})

