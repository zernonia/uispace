// The page's say over motion: --us-motion-scale and --us-motion-bounce, read by every spring in
// @uispace/core where it starts (a toggle group's pill, a sheet's snap), and the theme's CSS
// spring durations following --us-motion-scale. In all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, pressText } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/motion.ts',
  '../../packages/core/src/physics.ts',
  '../../packages/core/src/components/toggle-group.ts',
  '../../packages/core/src/components/sheet.ts',
  '../../packages/core/src/gestures/sheet.ts',
  '../../packages/theme/src/tokens.css',
  '../../registry/toggle-group/toggle-group.spec.mjs',
  '../../registry/sheet/sheet.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: --us-motion-scale and --us-motion-bounce tune the springs in core and the theme`, async () => {
    b.errors.length = 0
    const p = b.page
    const visit = async (c) => {
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await p.$eval(`#${c}`, (e) => e.scrollIntoView({ block: 'center' }))
      await wait(400)
    }
    const tuneOn = (sel, css) => p.$eval(sel, (e, css) => e.setAttribute('style', css), css)
    const pillX = () => p.$eval('#toggle-group [data-slot=toggle-group-pill]', (e) => Math.round(e.getBoundingClientRect().x))
    const item = (i) => p.$$eval('#toggle-group [data-slot=toggle-group-item]', (l, i) => { const r = l[i].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, i)

    // A toggle group's pill: scale 0 lands at once; scale 4 is still on its way when 1 would be there.
    await visit('toggle-group')
    await tuneOn('#toggle-group', '--us-motion-scale: 0')
    await p.mouse.click(...(await item(2)))
    await wait(80)
    const instant = await pillX()
    await wait(700)
    assert.equal(instant, await pillX(), 'at --us-motion-scale: 0 the pill is already there')
    await tuneOn('#toggle-group', '--us-motion-scale: 4')
    await p.mouse.click(...(await item(0)))
    await wait(450)
    const early = await pillX()
    await wait(3500)
    const end = await pillX()
    assert.notEqual(early, end, 'at --us-motion-scale: 4 it is still moving after 450 ms')

    // A sheet's snap (a gesture spring), from the element it moves.
    await visit('sheet')
    await tuneOn('#sheet', '--us-motion-scale: 0')
    const top = () => p.$eval('#sheet [data-slot=sheet-panel]', (e) => Math.round(e.getBoundingClientRect().y))
    await pressText('#sheet', 'Open')
    await wait(80)
    const opened = await top()
    await wait(900)
    assert.equal(opened, await top(), 'the sheet snaps open at once')

    // The theme's CSS springs follow the same variable on :root.
    const duration = (scale) => p.evaluate((scale) => {
      document.documentElement.style.setProperty('--us-motion-scale', scale)
      const d = document.createElement('div')
      d.style.transitionDuration = 'var(--us-spring-snappy-duration)'
      document.body.append(d)
      const s = getComputedStyle(d).transitionDuration
      d.remove()
      document.documentElement.style.removeProperty('--us-motion-scale')
      return parseFloat(s)
    }, scale)
    const one = await duration('1')
    assert.ok(one > 0.3, `the snappy spring takes ${one}s`)
    assert.ok(Math.abs((await duration('2')) - one * 2) < 0.01, 'twice as long at --us-motion-scale: 2')

    // Bounce: 0.9 overshoots the target, 0 never does. (In some demos nothing starts pressed, and
    // the first press only places the pill, so press once before measuring.)
    await visit('toggle-group')
    await p.mouse.click(...(await item(1)))
    await wait(1200)
    const overshoot = async (bounce, to) => {
      await tuneOn('#toggle-group', `--us-motion-bounce: ${bounce}; --us-motion-scale: 1.5`)
      const [x, y] = await item(to)
      const from = await pillX()
      const run = p.evaluate(() => new Promise((done) => {
        const pill = document.querySelector('#toggle-group [data-slot=toggle-group-pill]')
        const xs = []
        const t0 = performance.now()
        const tick = () => { xs.push(pill.getBoundingClientRect().x); performance.now() - t0 < 1800 ? requestAnimationFrame(tick) : done(xs) }
        requestAnimationFrame(tick)
      }))
      await p.mouse.click(x, y)
      const xs = await run
      const end = xs.at(-1), dir = Math.sign(end - from)
      return Math.max(...xs.map((v) => (v - end) * dir))
    }
    assert.ok((await overshoot(0.9, 2)) > 2, 'at --us-motion-bounce: 0.9 the pill overshoots')
    assert.ok((await overshoot(0, 0)) < 1, 'at --us-motion-bounce: 0 it does not')
    assert.deepEqual(b.errors, [])
  })
}
