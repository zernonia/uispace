// Event calendar, data grid and Gantt chart, in all six frameworks with a real mouse and keyboard.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS, keyboardRadios } from './shared.mjs'
import { kit, S } from './next-kit.mjs'
import { fromTsv, toTsv } from '../../packages/core/dist/components/data-grid.js'
import { pushAfter } from '../../packages/core/dist/components/gantt-chart.js'

import.meta.glob([
  '../../packages/core/src/components/{event-calendar,data-grid,gantt-chart}.ts',
  '../../registry/{event-calendar,data-grid,gantt-chart}/*.spec.mjs',
  '../../packages/theme/src/work-apps.css',
  '../../apps/playground/src/animated/items-work.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1280, height: 900 }) })
afterAll(() => b.close())

test('the helpers: the clipboard and the plan', () => {
  const cells = [['a', 'say "hi"'], ['two\nlines', ''], ['tab\there', '3']]
  assert.deepEqual(fromTsv(toTsv(cells)), cells)
  assert.deepEqual(fromTsv('1\t2\r\n3\t4\r\n'), [['1', '2'], ['3', '4']])
  const t = (id, start, end, after) => ({ id, label: id, start, end, after })
  const r = pushAfter([t('a', '2027-03-01', '2027-03-05'), t('b', '2027-03-04', '2027-03-06', ['a']), t('c', '2027-03-07', '2027-03-07', ['b']), t('d', '2027-03-20', '2027-03-21', ['c'])], 'a')
  assert.deepEqual(r.moved, ['b', 'c'])
  assert.deepEqual(r.tasks.map((x) => [x.start, x.end]), [['2027-03-01', '2027-03-05'], ['2027-03-06', '2027-03-08'], ['2027-03-09', '2027-03-09'], ['2027-03-20', '2027-03-21']])
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: the 0.4 work apps`, async () => {
    const { p, visit: open, count, text, texts, attr, log, clean } = kit(b, fw)
    const visit = async (c) => { await open(c); await p.addStyleTag({ content: 'section[id]{grid-column:1/-1!important;max-width:none!important}.demo{width:100%}' }); await wait(350) }
    const box = (sel) => p.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
    const pull = async (x, y, dx, dy) => { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y + dy, { steps: 10 }); await wait(120); await p.mouse.up(); await wait(450) }

    // ---- Event calendar
    await visit('event-calendar')
    const ev = (id) => `${S('event-calendar-event')}[data-id="${id}"]`
    const said = (id) => attr(`${ev(id)} ${S('event-calendar-press')}`, 'aria-label')
    const sheet = await box(S('event-calendar-sheet'))
    const [col, hour] = [sheet.w / 7, sheet.h / 14]
    assert.equal(await text(S('event-calendar-title')), '8 – 14 March 2027')
    let r = await box(ev('shoot'))
    await pull(r.x + 20, r.y + 24, col, hour)
    assert.equal(await said('shoot'), 'Product shoot, Wednesday 10 March, 10:30 to 14:00', 'a drag moves it a day and an hour')
    assert.match(await log(), /^move: Product shoot, 2027-03-10 10:30/)
    r = await box(ev('type'))
    await pull(r.x + r.w / 2, r.y + r.h - 3, 0, hour / 2)
    assert.equal(await said('type'), 'Type lab, Wednesday 10 March, 09:00 to 11:00', 'its edge makes it longer')
    const top = (await box(S('event-calendar-body'))).y
    await pull(sheet.x + col * 5.5, top + hour * 1.5, 0, hour * 2)
    await p.keyboard.type('Sunday roast')
    await p.keyboard.press('Enter')
    await wait(250)
    assert.match(await log(), /^rename: Sunday roast, 2027-03-13/, 'drawing on the hours adds one, ready to name')
    const roast = async () => p.$$eval(S('event-calendar-press'), (l) => l.map((e) => e.getAttribute('aria-label')).find((s) => s.startsWith('Sunday roast')))
    const was = await roast()
    await p.keyboard.press('ArrowRight')
    await wait(120)
    assert.match(await roast(), /Sunday 14 March/)
    await p.keyboard.down('Shift'); await p.keyboard.press('ArrowDown'); await p.keyboard.up('Shift')
    await wait(120)
    assert.notEqual((await roast()).split('to ')[1], was.split('to ')[1])
    await p.keyboard.press('Delete')
    await wait(150)
    assert.equal(await roast(), undefined, 'Delete removes it')
    await keyboardRadios('[data-part="event-calendar-views"]', `${fw}: calendar view`)
    await visit('event-calendar')
    await p.$$eval(`#event-calendar [data-slot="segmented-control-item"]`, (l) => l[2].scrollIntoView({ block: 'center' }))
    const seg = await p.$$eval('#event-calendar [data-slot="segmented-control-item"]', (l) => { const r = l[2].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.click(...seg)
    await wait(700)
    assert.equal(await text(S('event-calendar-title')), 'March 2027')
    assert.match(await log(), /month/)
    r = await box(ev('print'))
    await pull(r.x + 20, r.y + 8, (await box(S('event-calendar-sheet'))).w / 7, 0)
    assert.match(await said('print'), /Thursday 18 March, 08:30 to 12:00/, 'in a month it keeps its hours')
    await p.click(S('event-calendar-more'))
    await wait(500)
    assert.match(await text(S('event-calendar-title')), /day \d+ March/, '“more” opens the day')
    clean('event calendar')

    // ---- Data grid
    await visit('data-grid')
    const cell = async (row, c) => p.$eval(`[data-r="${row}"]`, (e, c) => { const q = e.querySelectorAll('[role="gridcell"]')[c].getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2] }, c)
    const value = (row, c) => p.$eval(`[data-r="${row}"]`, (e, c) => e.querySelectorAll('[role="gridcell"]')[c].textContent.trim(), c)
    assert.ok((await count(S('data-grid-row'))) < 40, 'only the rows on screen exist')
    await p.mouse.click(...(await cell(2, 1)))
    await p.keyboard.type('Bergen')
    await p.keyboard.press('Enter')
    await wait(150)
    assert.equal(await value(2, 1), 'Bergen')
    assert.match(await log(), /city is now Bergen/)
    const active = () => p.$eval('[data-active]', (e) => [Number(e.closest('[data-r]').dataset.r), Number(e.ariaColIndex) - 1])
    assert.deepEqual(await active(), [3, 1], 'Enter goes down')
    await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight')
    const qty = await value(3, 3)
    await p.keyboard.type('lots')
    await p.keyboard.press('Tab')
    await wait(120)
    assert.equal(await value(3, 3), qty, 'text is refused in a number column')
    assert.match(await text(S('data-grid-said')), /isn’t a number/)
    const paste = (t) => p.evaluate((t) => { const d = new DataTransfer(); d.setData('text/plain', t); document.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })) }, t)
    await p.mouse.click(...(await cell(4, 2)))
    await paste('Glass jar\t3\t1,250.50\nTea towel\t2\t18')
    await wait(200)
    assert.deepEqual([await value(4, 2), await value(4, 3), await value(4, 4), await value(5, 2)], ['Glass jar', '3', '$1,250.50', 'Tea towel'], 'a block pastes from its corner')
    assert.match(await text(S('data-grid-said')), /6 cells pasted/)
    await p.keyboard.down('Control'); await p.keyboard.press('z'); await p.keyboard.up('Control')
    await wait(150)
    assert.notEqual(await value(4, 2), 'Glass jar', 'undo takes the whole paste back')
    const [x0, y0] = await cell(1, 3), [x1, y1] = await cell(4, 3)
    await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x1, y1, { steps: 6 }); await p.mouse.up()
    await wait(150)
    const sum = (await Promise.all([1, 2, 3, 4].map((i) => value(i, 3)))).reduce((s, v) => s + Number(v), 0)
    assert.ok((await text(S('data-grid-stats'))).includes(`Sum${sum}`) || (await text(S('data-grid-stats'))).replace(/\s/g, '').includes(`Sum${sum}`), 'a range is added up')
    const head = await p.$$eval(S('data-grid-sort'), (l) => { const r = l[4].getBoundingClientRect(); return [r.x + r.width - 30, r.y + r.height / 2] })
    await p.mouse.click(...head); await p.mouse.click(...head)
    await wait(300)
    const money = async (i) => Number((await value(i, 4)).replace(/[^\d.]/g, ''))
    assert.ok((await money(0)) >= (await money(3)), 'two clicks sort from the largest')
    const edge = await p.$$eval(S('data-grid-resize'), (l) => { const r = l[1].getBoundingClientRect(); return [r.x + 4, r.y + 10] }), w0 = (await box(`${S('data-grid-head')}:nth-of-type(2)`)).w
    await pull(...edge, 60, 0)
    const w1 = await p.$$eval(S('data-grid-head'), (l) => l[1].getBoundingClientRect().width)
    assert.ok(Math.abs(w1 - 190) < 3, `the column is wider (${w0} to ${w1})`)
    await p.mouse.click(...(await cell(1, 1)))
    await p.keyboard.down('Control'); await p.keyboard.press('End'); await p.keyboard.up('Control')
    await wait(350)
    assert.equal(await attr('[data-active]', 'aria-colindex'), '9')
    assert.equal(await p.$eval('[data-active]', (e) => e.closest('[data-r]').dataset.r), '9999')
    clean('data grid')

    // ---- Gantt chart
    await visit('gantt-chart')
    const bar = (id) => `${S('gantt-chart-bar')}[data-id="${id}"]`
    const dates = (id) => attr(`${bar(id)} ${S('gantt-chart-press')}`, 'aria-label')
    r = await box(bar('signs'))
    await pull(r.x + 60, r.y + 14, 34 * 3, 0)
    assert.match(await dates('signs'), /13 March to 19 March, 7 days/)
    assert.match(await dates('ok'), /19 March/, 'the milestone after it moves along')
    assert.match(await log(), /Signs and sounds: move, 6 moved along/)
    r = await box(bar('flow'))
    await pull(r.x + r.w - 2, r.y + 14, 34 * 2, 0)
    assert.match(await dates('flow'), /8 March to 14 March, 7 days/)
    r = await box(bar('flow'))
    const to = await box(bar('signs'))
    await p.mouse.move(r.x + 20, r.y + 14)
    await wait(250)
    await pull(r.x + r.w + 9, r.y + 14, to.x + 30 - r.x - r.w - 9, to.y - r.y)
    assert.match(await dates('signs'), /after Talk to the crew and Ticket flow/, 'pulling the dot ties them')
    assert.match(await dates('signs'), /15 March/)
    await p.focus(`${bar('signs')} button`)
    await p.keyboard.press('ArrowRight')
    await wait(500)
    assert.match(await dates('signs'), /16 March/)
    const rows = await count(S('gantt-chart-name'))
    await p.click(S('gantt-chart-fold'))
    await wait(300)
    assert.equal(await count(S('gantt-chart-name')), rows - 2, 'a group folds')
    assert.ok((await texts(S('gantt-chart-fold')))[0].startsWith('Learn'))
    clean('gantt chart')
  })
}
