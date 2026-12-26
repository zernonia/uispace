// Waveform trimmer, quote calculator and seat picker, in all six frameworks with a real mouse and keyboard.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'
import { trimSamples } from '../../packages/core/dist/components/waveform-trimmer.js'
import { quoteOf } from '../../packages/core/dist/blocks/quote-calculator.js'
import { bestSeats, layoutSeats } from '../../packages/core/dist/blocks/seat-picker.js'

import.meta.glob([
  '../../packages/core/src/components/waveform-trimmer.ts',
  '../../packages/core/src/blocks/{quote-calculator,seat-picker}.ts',
  '../../registry/{waveform-trimmer,quote-calculator,seat-picker}/*.spec.mjs',
  '../../packages/theme/src/blocks-7.css',
  '../../apps/playground/src/animated/items-work.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1280, height: 960 }) })
afterAll(() => b.close())

test('the sums: samples, prices and seats', () => {
  const d = Float32Array.from({ length: 1000 }, (_, i) => i)
  assert.equal(trimSamples(d, 100, 2, 4).length, 200)
  assert.equal(trimSamples(d, 100, 2, 4)[0], 200)
  const cut = trimSamples(d, 1000, 0.4, 0.6, true)
  assert.equal(cut.length, 796, 'a cut loses the piece and the cross-fade')
  assert.equal(cut[0], 0)
  assert.equal(cut.at(-1), 999)
  const f = [{ id: 'n', label: 'N', kind: 'range', value: 10, max: 20, price: 3 }, { id: 'd', label: 'D', kind: 'choice', options: [{ value: 'a', label: 'A', times: 1 }, { value: 'b', label: 'B', times: 1.5 }] }, { id: 'x', label: 'X', kind: 'extra', price: 20 }]
  assert.equal(quoteOf(f, {}, 50).total, 80)
  assert.equal(quoteOf(f, { d: 'b', x: true }, 50).total, 150, 'a factor counts everything, wherever it is asked')
  assert.equal(quoteOf(f, { n: 999 }, 0).total, 60, 'numbers stay in their range')
  const k = [{ id: 's', label: 'S', price: 1 }], room = layoutSeats([{ label: 'A', seats: 'sss_sss' }, { label: 'B', seats: 'sss_sss' }], k, ['B3'])
  assert.equal(room.seats.length, 12)
  assert.deepEqual(bestSeats(room.seats, 3), ['B4', 'B5', 'B6'], 'side by side, never over an aisle')
  assert.deepEqual(bestSeats(room.seats, 4), [])
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: trimming, pricing and seating`, async () => {
    const { p, visit: open, count, text, texts, attr, log, clean, tap, tapText } = kit(b, fw)
    const visit = async (c) => { await open(c); await p.addStyleTag({ content: 'section[id]{grid-column:1/-1!important;max-width:none!important}.demo,.frame{width:100%!important;max-width:none!important}' }); await wait(500) }
    const box = (sel) => p.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })

    // ---- Waveform trimmer
    await visit('waveform-trimmer')
    for (let i = 0; i < 40 && (await attr(S('waveform-trimmer'), 'data-status')) !== 'ready'; i++) await wait(100)
    const h = (n) => `${S('waveform-trimmer-handle')}[data-handle="${n}"]`
    assert.equal(await attr(h('start'), 'aria-valuenow'), '1.6')
    assert.equal(await text(`${S('waveform-trimmer-length')} b`), '0:03.20')
    const t = await box(S('waveform-trimmer-track')), s = await box(h('start'))
    await p.mouse.move(s.x + 9, s.y + 60)
    await p.mouse.down()
    await p.mouse.move(s.x + 9 + t.w / 7.2, s.y + 60, { steps: 8 })
    await p.mouse.up()
    await wait(150)
    assert.ok(Math.abs(Number(await attr(h('start'), 'aria-valuenow')) - 2.6) < 0.03, 'a handle follows the pointer')
    await p.keyboard.press('ArrowRight')
    await wait(100)
    assert.ok(Math.abs(Number(await attr(h('start'), 'aria-valuenow')) - 2.65) < 0.03, 'and the arrow keys')
    await p.keyboard.press('Home')
    await wait(100)
    assert.equal(await attr(h('start'), 'aria-valuenow'), '0')
    await tap(S('waveform-trimmer-play'))
    assert.equal(await attr(S('waveform-trimmer-play'), 'aria-label'), 'Stop')
    await tap(S('waveform-trimmer-play'))
    assert.equal(await attr(S('waveform-trimmer-play'), 'aria-label'), 'Play the result')
    await tapText(S('segmented-control-item'), 'Cut out')
    assert.equal(await text(`${S('waveform-trimmer-length')} b`), '0:02.40', 'cutting out keeps the rest')
    await tapText('button', 'Save clip')
    assert.match(await log(), /^Harbour, take 3\.wav, 20\d KB$/)
    clean('waveform-trimmer')

    // ---- Quote calculator
    await visit('quote-calculator')
    const total = () => attr(`${S('quote-calculator-total')} ${S('number-ticker')}`, 'aria-label')
    assert.equal(await total(), '€354')
    await p.focus(S('quote-calculator-range'))
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.equal(await total(), '€371', 'a slider moves the price')
    await tap(S('quote-calculator-extra'), 1)
    assert.equal(await total(), '€276')
    assert.equal(await attr(S('quote-calculator-extra'), 'aria-checked', 1), 'false')
    const day = await p.$$eval(S('radio'), (l) => l.findIndex((e) => e.textContent.includes('Weekend')))
    await tap(S('radio'), day)
    assert.equal(await total(), '€345', 'and a weekend a quarter more')
    assert.ok((await texts(`${S('quote-calculator-lines')} span`)).includes('Weekend'))
    await tapText('button', 'Book this move')
    assert.equal(await log(), 'Booked for €345')
    clean('quote-calculator')

    // ---- Seat picker
    await visit('seat-picker')
    const seat = (id) => `${S('seat-picker-seat')}[data-id="${id}"]`
    assert.equal(await attr(seat('H6'), 'aria-label'), 'Row H, seat 6, Sofa, €19')
    await tap(seat('H6'))
    assert.equal(await log(), 'H6: €19')
    assert.equal(await count(S('seat-picker-tip')), 1, 'the price shows at the seat')
    await p.keyboard.press('ArrowRight')
    await wait(120)
    await p.keyboard.press('Space')
    await wait(150)
    assert.equal(await log(), 'H6, H7: €38', 'the arrows go from seat to seat')
    await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft')
    await wait(120)
    assert.equal(await p.evaluate(() => document.activeElement.dataset.id), 'H2', 'past the taken ones')
    await tap(seat('A4'))
    assert.equal(await log(), 'H6, H7: €38', 'a taken seat stays taken')
    await tap(S('seat-picker-count'), 2, 600)
    assert.equal(await log(), 'F6, F7, F8: €42')
    assert.equal(await count(`${S('seat-picker-list')} li`), 3)
    await tap(`${S('seat-picker-list')} button`)
    assert.equal(await log(), 'F7, F8: €28')
    await tapText('button', 'Book these seats')
    assert.equal(await log(), 'Booked F7, F8')
    clean('seat-picker')
  }, 90000)
}
