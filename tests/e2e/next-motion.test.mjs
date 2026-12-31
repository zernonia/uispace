// Stories, dynamic island, orbit, scroll stack, scroll beam, photo pile, split-flap and image lens,
// in all six frameworks with a real mouse.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'

import.meta.glob([
  '../../packages/core/src/components/{stories,dynamic-island,orbit,scroll-stack,scroll-beam,photo-pile,split-flap,image-lens}.ts',
  '../../registry/{stories,dynamic-island,orbit,scroll-stack,scroll-beam,photo-pile,split-flap,image-lens}/*.spec.mjs',
  '../../packages/theme/src/motion-2.css',
  '../../apps/playground/src/animated/items-next.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1200, height: 900 }) })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: the 0.4 motion components`, async () => {
    const { p, visit, at, tap, tapText, hover, drag, count, attr, text, log, focused, clean } = kit(b, fw)
    const num = (sel, f, i = 0) => p.$$eval(sel, (l, f, i) => { const r = l[i].getBoundingClientRect(); return r[f] }, f, i)

    await visit('stories')
    const part = () => p.$eval(S('stories'), (e) => Number(e.style.getPropertyValue('--part')))
    const one = await part()
    await wait(400)
    assert.ok((await part()) > one, 'the clock runs')
    const [x, y] = await at(S('stories-stage'))
    await p.mouse.click(x + 80, y)
    await wait(200)
    assert.match(await log(), /^Story 2/)
    await p.mouse.click(x - 120, y)
    await wait(150)
    assert.match(await log(), /^Story 1/)
    await p.mouse.move(x, y); await p.mouse.down(); await wait(320)
    const held = await part()
    await wait(300)
    assert.ok(Math.abs((await part()) - held) < 0.001, 'holding stops the clock')
    await p.mouse.up()
    await drag(S('stories-stage'), 2, 190, { after: 500 })
    assert.equal(await log(), 'Closed with a swipe')
    await tap(S('stories-pause'))
    const stopped = await part()
    await wait(250)
    assert.equal(await part(), stopped)
    clean('stories')

    await visit('dynamic-island')
    const shell = S('dynamic-island-shell')
    const small = await num(shell, 'width')
    await tap(S('dynamic-island-toggle'), 0, 900)
    assert.ok((await num(shell, 'width')) > small + 100, 'it grows')
    const inside = await p.$eval(shell, (e) => { const o = e.getBoundingClientRect(); return [...e.querySelectorAll('button')].every((x) => { const r = x.getBoundingClientRect(); return r.left >= o.left - 1 && r.right <= o.right + 1 && r.bottom <= o.bottom + 1 }) })
    assert.ok(inside, 'its buttons fit inside')
    await p.keyboard.press('Escape'); await wait(700)
    assert.ok((await num(shell, 'width')) < small + 12, 'Escape folds it')
    assert.equal(await focused(), 'dynamic-island-toggle')
    await tapText('#dynamic-island button', 'Call', 600)
    await tap(S('dynamic-island-toggle'), 0, 700)
    await tapText(`${S('dynamic-island-actions')} button`, 'Answer', 600)
    assert.equal(await log(), 'call: answer')
    assert.equal(await attr(S('dynamic-island-face'), 'data-face'), 'rest')
    clean('dynamic island')

    await visit('orbit')
    const item = S('orbit-item')
    const from = await num(item, 'x', 5)
    await wait(600)
    assert.ok(Math.abs((await num(item, 'x', 5)) - from) + 0.0 > 0.5, 'it turns')
    await hover(item, 5)
    await wait(1300)
    const still = await num(item, 'x', 5)
    await wait(300)
    assert.ok(Math.abs((await num(item, 'x', 5)) - still) < 0.6, 'it stops under the pointer')
    assert.equal(await count(`${item}[data-on]`), 1)
    await tap(`${item}[data-on]`)
    assert.match(await log(), /^Say hello to/)
    clean('orbit')

    await visit('scroll-stack')
    await hover('#scroll-stack .demo')
    await p.mouse.wheel({ deltaY: 500 }); await wait(500)
    const sink = await p.$$eval(S('scroll-stack-card'), (l) => l.map((e) => Number(e.style.getPropertyValue('--sink'))))
    assert.ok(sink[0] > 0.04 && sink[0] > sink[1] && sink.at(-1) === 0, `covered cards sink (${sink})`)
    clean('scroll stack')

    await visit('scroll-beam')
    const lit = await count(`${S('scroll-beam-stop')}[data-on]`)
    await hover('#scroll-beam .demo')
    await p.mouse.wheel({ deltaY: 3000 }); await wait(1300)
    assert.ok(lit < 4 && (await count(`${S('scroll-beam-stop')}[data-on]`)) === 4, 'every stop is lit at the end')
    await p.mouse.wheel({ deltaY: -3000 }); await wait(1300)
    assert.equal(await count(`${S('scroll-beam-stop')}[data-on]`), lit, 'and it goes back')
    clean('scroll beam')

    await visit('photo-pile')
    const print = S('photo-pile-print')
    // On a busy machine the moves arrive too slowly to be a throw: put it back and throw again
    let far = 0
    for (let go = 0; go < 4 && far <= 62; go++) {
      if (go) await drag(print, -60, 10, { i: 6, steps: 12, ms: 40 })
      const was = await num(print, 'x', 6)
      await drag(print, 60, -10, { i: 6, steps: 6, ms: 16 })
      far = (await num(print, 'x', 6)) - was
    }
    assert.ok(far > 62, `it goes on after the throw (${far}px)`)
    const [px, tx] = [await num(print, 'right', 6), await num(S('photo-pile-table'), 'right')]
    assert.ok(px <= tx + 12, 'and stays on the table')
    await tap(S('photo-pile-tidy'), 0, 1200)
    assert.equal(await text(S('photo-pile-tidy')), 'Scatter')
    const tops = await p.$$eval(print, (l) => new Set(l.map((e) => Math.round(e.getBoundingClientRect().top / 4))).size)
    assert.ok(tops <= 3, 'tidy makes rows')
    clean('photo pile')

    await visit('split-flap', 2600)
    const row = (n) => p.$$eval(S('split-flap-row'), (l, n) => [...l[n].children].map((c) => c.children[1].dataset.ch).join('').trim(), n)
    assert.equal(await row(0), '08:14  LISBON    04')
    await tapText('#split-flap button', 'Next departures', 250)
    assert.notEqual(await row(0), '19:05  SEVILLE   03', 'it takes its time')
    await wait(2600)
    assert.equal(await row(0), '19:05  SEVILLE   03')
    assert.match(await p.$eval('#split-flap [aria-live]', (e) => e.textContent), /SEVILLE/)
    clean('split flap')

    await visit('image-lens')
    const glass = S('image-lens-glass')
    assert.equal(Number(await p.$eval(glass, (e) => getComputedStyle(e).opacity)), 0)
    const [cx, cy] = await at(S('image-lens'))
    await p.mouse.move(cx - 20, cy); await p.mouse.move(cx, cy, { steps: 4 }); await wait(500)
    assert.ok(Math.abs((await num(glass, 'x')) + (await num(glass, 'width')) / 2 - cx) < 2, 'the glass is under the pointer')
    await p.mouse.wheel({ deltaY: -240 }); await wait(150)
    assert.match(await log(), /closer/)
    await p.mouse.move(2, 2); await wait(500)
    assert.equal(Number(await p.$eval(glass, (e) => getComputedStyle(e).opacity)), 0)
    clean('image lens')
  }, 150000)
}
