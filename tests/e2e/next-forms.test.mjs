// Wheel picker, masked input, phone input, mention input, filter builder, schedule editor and
// barcode, in all six frameworks with a real mouse and keyboard.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, keyboardPopup, keyboardRadios } from './shared.mjs'
import { kit, S } from './next-kit.mjs'
import { applyMask } from '../../packages/core/dist/components/masked-input.js'
import { encodeBarcode } from '../../packages/core/dist/components/barcode.js'
import { readSchedule, writeSchedule } from '../../packages/core/dist/components/schedule-editor.js'
import { matchFilter } from '../../packages/core/dist/components/filter-builder.js'

import.meta.glob([
  '../../packages/core/src/components/{wheel-picker,masked-input,phone-input,mention-input,filter-builder,schedule-editor,barcode}.ts',
  '../../registry/{wheel-picker,masked-input,phone-input,mention-input,filter-builder,schedule-editor,barcode}/*.spec.mjs',
  '../../packages/theme/src/ui-5.css',
  '../../apps/playground/src/animated/items-next.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1200, height: 900 }) })
afterAll(() => b.close())

test('the helpers: masks, barcodes, schedules and filters', () => {
  assert.deepEqual(applyMask('4242-42', '#### ####'), { value: '4242 42', raw: '424242', complete: false })
  assert.equal(applyMask('ab12cd', 'AA-##').value, 'AB-12')
  // Known codes: the EAN of a Stabilo pen, a wrong check digit, and Code 128's "Wikipedia" sum (88).
  assert.equal(encodeBarcode('400638133393', 'ean13').text, '4 006381 333931')
  assert.equal(encodeBarcode('4006381333930', 'ean13'), null)
  assert.equal(encodeBarcode('4006381333931', 'ean13').bits.length, 95)
  assert.ok(encodeBarcode('Wikipedia').bits.endsWith(`${'11110010010'}1100011101011`), 'Code 128 check symbol')
  assert.equal(encodeBarcode('12345678').bits.length, 11 * 6 + 13, 'digits go in pairs')
  assert.equal(encodeBarcode('*', 'code39'), null)
  for (const rule of ['0 9 * * 1-5', '15 * * * *', '30 18 * * 5', '0 8 31 * *', '5 0 * * *']) assert.equal(writeSchedule(readSchedule(rule)), rule)
  assert.equal(readSchedule('*/5 * * * *'), null)
  const f = { id: 'a', join: 'and', rules: [{ id: '1', field: 'n', op: 'more', value: '5' }, { id: 'g', join: 'or', rules: [{ id: '2', field: 'c', op: 'is', value: 'MY' }, { id: '3', field: 'v', op: 'yes', value: '' }] }] }
  assert.equal(matchFilter({ n: 9, c: 'my' }, f), true)
  assert.equal(matchFilter({ n: 9, c: 'sg' }, f), false)
  assert.equal(matchFilter({ n: 1, v: true }, f), false)
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: the 0.4 form components`, async () => {
    const { p, visit, tap, tapText, drag, count, texts, text, val, attr, log, focused, all, clean } = kit(b, fw)

    // Wheel picker
    await visit('wheel-picker')
    const col = S('wheel-picker-column')
    assert.equal(await attr(col, 'aria-valuetext'), '06')
    await drag(col, 0, -72, { steps: 12, ms: 30 })
    assert.ok(Number(await attr(col, 'aria-valuetext')) >= 8, 'a drag turns the drum')
    await tap(col, 1, 700)
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await wait(700)
    assert.equal(await attr(col, 'aria-valuetext', 1), '55', 'arrow keys step, even in a hurry')
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('End'); await wait(700)
    assert.match(await log(), /PM$/)
    const was = await attr(col, 'aria-valuetext')
    await tapText('#wheel-picker button', 'Sleep in', 900)
    const now = [0, 1, 2].map((i) => attr(col, 'aria-valuetext', i))
    assert.equal((await Promise.all(now)).join(' '), was === '09' ? '06 45 AM' : '09 30 AM', 'it follows its value')
    clean('wheel picker')

    // Masked input
    await visit('masked-input')
    const mask = S('masked-input-field')
    assert.equal(await val(mask), '4242 4242 42')
    await tap(mask)
    await p.keyboard.press('End')
    await p.keyboard.type('4242424')
    assert.equal(await val(mask), '4242 4242 4242 4242', 'it stops when full')
    assert.match(await log(), /complete/)
    for (let i = 0; i < 9; i++) await p.keyboard.press('ArrowLeft')
    await p.keyboard.press('Backspace')
    assert.deepEqual(await p.$eval(mask, (e) => [e.value, e.selectionStart]), ['4242 4244 2424 242', 8], 'backspace over a space takes the digit before it')
    await p.keyboard.type('9')
    assert.deepEqual(await p.$eval(mask, (e) => [e.value, e.selectionStart]), ['4242 4249 4242 4242', 9], 'the caret stays')
    clean('masked input')

    // Phone input
    await visit('phone-input')
    await keyboardPopup('[data-part="phone-input-country"]', '[data-part="phone-input-picker"]', `${fw} phone country`)
    await tap('[data-part="phone-input-country"]', 0, 500)
    await p.keyboard.type('portu')
    await p.keyboard.press('Enter')
    await wait(500)
    assert.equal(await focused(), 'phone-input-field', 'picking a country moves on to the number')
    assert.match(await log(), /^\+351/)
    await all()
    await p.keyboard.type('+447700900123')
    await wait(100)
    assert.match(await log(), /^\+447700900123, valid/, 'a typed code finds its country')
    assert.equal(await val(S('phone-input-field')), '7700 900123')
    clean('phone input')

    // Mention input
    await visit('mention-input')
    const field = S('mention-input-field')
    assert.equal(await count(S('mention-input-chip')), 1, 'a stored mention is a chip')
    await tap(field)
    await p.keyboard.down('Control'); await p.keyboard.press('End'); await p.keyboard.up('Control')
    await p.keyboard.type('@k')
    await wait(150)
    assert.equal((await texts(`${S('mention-input-option')} b`))[0], 'Kenji Mori')
    await p.keyboard.press('Enter')
    await p.keyboard.type('/due')
    await wait(150)
    await tap(S('mention-input-option'))
    assert.equal(await log(), '3 mentioned: Maya Lindqvist, Kenji Mori, due Friday')
    assert.equal(await focused(), 'mention-input-field', 'a click on the list keeps the caret')
    await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace'); await wait(100)
    assert.equal(await count(S('mention-input-chip')), 2, 'backspace takes a chip whole')
    await p.keyboard.type('@m'); await wait(120); await p.keyboard.press('Escape'); await wait(80)
    assert.equal(await count(S('mention-input-option')), 0)
    clean('mention input')

    // Filter builder
    await visit('filter-builder')
    assert.equal(await val('[data-part="field"][data-rule="r2"]'), 'spend', 'selects show the filter')
    assert.equal(await val('[data-part="op"][data-rule="r2"]'), 'more')
    await p.select('[data-part="field"][data-rule="r2"]', 'joined')
    await wait(150)
    assert.equal(await attr('input[data-rule="r2"]', 'type'), 'date', 'a date field brings a date value')
    assert.equal(await val('[data-part="op"][data-rule="r2"]'), 'before')
    await tap(S('filter-builder-join'))
    assert.match(await log(), /joined by or/)
    await tapText(`${S('filter-builder-foot')} button`, 'Add group', 400)
    assert.match(await log(), /^5 rules/)
    assert.equal(await p.evaluate(() => document.activeElement.dataset.part), 'field', 'the new rule takes focus')
    await tap(S('filter-builder-remove'))
    assert.match(await log(), /^4 rules/)
    clean('filter builder')

    // Schedule editor
    await visit('schedule-editor')
    assert.equal(await text(S('schedule-editor-text')), 'Every weekday at 09:00')
    assert.deepEqual(await texts(`${S('schedule-editor-runs')} span`), ['Wed 10 Mar', 'Thu 11 Mar', 'Fri 12 Mar'])
    await tap(S('schedule-editor-day'), 4)
    assert.equal(await text(S('schedule-editor-rule')), '0 9 * * 1,2,3,4')
    await tapText('#schedule-editor button', 'Read “30 18 * * 5”')
    assert.equal(await text(S('schedule-editor-text')), 'Every Friday at 18:30', 'it reads a rule')
    assert.equal(await val('[data-field="time"]'), '18:30')
    await keyboardRadios('[data-part="schedule-editor-every"]', `${fw} schedule`)
    clean('schedule editor')

    // Barcode
    await visit('barcode', 1200)
    const bars = await count(`${S('barcode-bars')} rect`)
    assert.ok(bars > 40, 'bars are drawn')
    await tapText('#barcode button', 'Next parcel')
    assert.equal(await text(S('barcode-text')), 'NW-8841-2208-OPO')
    clean('barcode')
  }, 120000)
}
