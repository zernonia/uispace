// Gesture behaviours through every framework, with real mouse input.
import { describe, test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { FRAMEWORKS, startBrowser, wait, drag, center, translateX, scaleOf } from './helpers.mjs'

// What these tests exercise, so `vitest run --changed` picks them when it changes.
import.meta.glob(['../../packages/core/src/physics.ts', '../../packages/core/src/gestures/**/*.ts', '../../apps/playground/src/gestures/data.ts', '../../packages/theme/src/{controls,animated,motion}.css'])

let b
beforeAll(async () => {
  b = await startBrowser()
  await b.page.goto(b.url('gestures.html'), { waitUntil: 'networkidle0' })
  await wait(800)
})
afterAll(() => b.close())

const topId = () => b.page.$eval('.dcard', (e) => e.dataset.id)
const deckButtons = () => b.page.$$('.panel:first-child .row button')
const undoIfNeeded = async () => {
  if ((await topId()) !== 'kyoto') { await (await deckButtons())[1].click(); await wait(1100) }
}

for (const fw of FRAMEWORKS) {
  describe(`${fw}: swipe deck`, () => {
    beforeAll(async () => {
      await b.page.evaluate((f) => window.__show(f), fw)
      await wait(700)
    })

    test('slow short drag springs back', async () => {
      await drag(b.page, '.dcard', 40, 0, { steps: 10, stepMs: 40, hold: 120 })
      await wait(900)
      assert.ok(Math.abs(await translateX(b.page, '.dcard')) < 0.5)
    })
    test('card behind grows during the drag, fling removes the top card', async () => {
      const [x, y] = await center(b.page, '.dcard')
      await b.page.mouse.move(x, y); await b.page.mouse.down()
      for (let i = 1; i <= 6; i++) { await b.page.mouse.move(x + i * 15, y); await wait(16) }
      await wait(40)
      assert.ok((await scaleOf(b.page, '.dcard', 1)) > 0.945, 'card behind scaled up')
      for (let i = 7; i <= 10; i++) { await b.page.mouse.move(x + i * 15, y); await wait(10) }
      await b.page.mouse.up(); await wait(900)
      assert.equal(await topId(), 'lisbon')
    })
    test('undo brings the card back to rest', async () => {
      await (await deckButtons())[1].click(); await wait(1100)
      assert.equal(await topId(), 'kyoto')
      assert.ok(Math.abs(await translateX(b.page, '.dcard')) < 0.5)
    })
    test('drag, hold still, release: no fling', async () => {
      await drag(b.page, '.dcard', 150, 0, { steps: 6, stepMs: 10, hold: 250 })
      await wait(1100)
      assert.equal(await topId(), 'kyoto')
    })
    test('quick 70px flick flings', async () => {
      // A busy runner can delay pointerup past the 40ms "held still" window, which
      // (correctly) reads as zero velocity. Allow a few attempts; one fling proves it.
      let flung = false
      for (let attempt = 0; attempt < 3 && !flung; attempt++) {
        await drag(b.page, '.dcard', 70, 0, { steps: 5, stepMs: 6 })
        await wait(1100)
        flung = (await topId()) !== 'kyoto'
      }
      assert.ok(flung, 'a quick flick flings the card')
      await undoIfNeeded()
    })
  })

  describe(`${fw}: bottom sheet`, () => {
    test('flick up lands on full; backdrop and page behind follow', async () => {
      await drag(b.page, '.sheet .grip', 0, -120, { steps: 5, stepMs: 10 })
      await wait(1000)
      assert.equal(await b.page.$eval('.sheet', (e) => e.dataset.snap), '2')
      assert.ok(Math.abs((await b.page.$eval('.sheet-backdrop', (e) => Number(e.style.opacity))) - 0.5) < 0.01)
      assert.ok(Math.abs((await scaleOf(b.page, '.behind')) - 0.93) < 0.005)
    })
    test('rubber band resists past the top (well under the pull)', async () => {
      const [gx, gy] = await center(b.page, '.sheet .grip')
      const top0 = await b.page.$eval('.sheet', (e) => e.getBoundingClientRect().top)
      await b.page.mouse.move(gx, gy); await b.page.mouse.down()
      for (let i = 1; i <= 10; i++) { await b.page.mouse.move(gx, gy - 15 * i); await wait(16) }
      await wait(60)
      const shown = top0 - (await b.page.$eval('.sheet', (e) => e.getBoundingClientRect().top))
      await b.page.mouse.up(); await wait(900)
      assert.ok(shown > 50 && shown < 80, `150px pull shows ${shown}px`)
    })
    test('button snaps back to peek', async () => {
      await b.page.$$eval('.panel:nth-child(2) .row button', (l) => l[0].click())
      await wait(1000)
      assert.equal(await b.page.$eval('.sheet', (e) => e.dataset.snap), '0')
      assert.equal(await b.page.$eval('.sheet-backdrop', (e) => Number(e.style.opacity)), 0)
    })
  })

  describe(`${fw}: lightbox`, () => {
    test('tile morphs open', async () => {
      await b.page.$$eval('.tile', (l) => l[1].click())
      await wait(120)
      const mid = await b.page.$eval('.lb-photo', (e) => e.getBoundingClientRect().width)
      await wait(1200)
      const open = await b.page.$eval('.lb-photo', (e) => e.getBoundingClientRect().width)
      assert.ok(mid < open - 20)
    })
    test('short slow drag springs back to rest', async () => {
      await drag(b.page, '.lb-photo', 10, 40, { steps: 10, stepMs: 40, hold: 150 })
      await wait(1000)
      assert.match(await b.page.$eval('.lb-photo', (e) => e.style.transform.replace(/\s+/g, '')), /translateX\(0px\)translateY\(0px\)scale\(1\)|translate\(0px,0px\)scale\(1\)/)
    })
    test('long pull dismisses back into the grid', async () => {
      await drag(b.page, '.lb-photo', 20, 170, { steps: 6, stepMs: 12 })
      await wait(1300)
      assert.equal(await b.page.$('.lb-photo'), null)
      assert.equal(await b.page.$$eval('.tile', (l) => l.length), 6)
    })
  })
}

test('no console errors or warnings', () => {
  assert.deepEqual(b.errors, [])
})
