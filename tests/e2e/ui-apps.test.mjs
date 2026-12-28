// UI components: input group, toggle group, file tree, kanban, tour, toc, timer, code, terminal, signature and more, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, click, lastLog, pressText, sampleCanvas, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/angle-slider.ts',
  '../../packages/core/src/components/animated-tooltip.ts',
  '../../packages/core/src/components/chat.ts',
  '../../packages/core/src/components/code-block.ts',
  '../../packages/core/src/components/credit-card.ts',
  '../../packages/core/src/components/editable.ts',
  '../../packages/core/src/components/file-tree.ts',
  '../../packages/core/src/components/image-zoom.ts',
  '../../packages/core/src/components/input-group.ts',
  '../../packages/core/src/components/kanban.ts',
  '../../packages/core/src/components/limelight-nav.ts',
  '../../packages/core/src/components/mini-calendar.ts',
  '../../packages/core/src/components/pin-list.ts',
  '../../packages/core/src/components/signature-pad.ts',
  '../../packages/core/src/components/terminal.ts',
  '../../packages/core/src/components/timer.ts',
  '../../packages/core/src/components/toc.ts',
  '../../packages/core/src/components/toggle-group.ts',
  '../../packages/core/src/components/tour.ts',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/controls.css',
  '../../packages/theme/src/data.css',
  '../../packages/theme/src/extras.css',
  '../../packages/theme/src/ui.css',
  '../../registry/angle-slider/angle-slider.spec.mjs',
  '../../registry/animated-tooltip/animated-tooltip.spec.mjs',
  '../../registry/chat/chat.spec.mjs',
  '../../registry/code-block/code-block.spec.mjs',
  '../../registry/credit-card/credit-card.spec.mjs',
  '../../registry/editable/editable.spec.mjs',
  '../../registry/file-tree/file-tree.spec.mjs',
  '../../registry/image-zoom/image-zoom.spec.mjs',
  '../../registry/input-group/input-group.spec.mjs',
  '../../registry/kanban/kanban.spec.mjs',
  '../../registry/limelight-nav/limelight-nav.spec.mjs',
  '../../registry/mini-calendar/mini-calendar.spec.mjs',
  '../../registry/pin-list/pin-list.spec.mjs',
  '../../registry/signature-pad/signature-pad.spec.mjs',
  '../../registry/terminal/terminal.spec.mjs',
  '../../registry/timer/timer.spec.mjs',
  '../../registry/toc/toc.spec.mjs',
  '../../registry/toggle-group/toggle-group.spec.mjs',
  '../../registry/tour/tour.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: UI components batch 2 (input group, toggle group, file tree, kanban, tour, toc, timer, code, terminal, signature, zoom, calendar, card, chat, limelight, tooltip, pins, editable, angle, data list)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(250)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const count = async (sel) => (await b.page.$$(sel)).length
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }
    const drag = async (from, to, steps = 14) => {
      await b.page.mouse.move(from.x, from.y)
      await b.page.mouse.down()
      for (let i = 1; i <= steps; i++) {
        await b.page.mouse.move(from.x + ((to.x - from.x) * i) / steps, from.y + ((to.y - from.y) * i) / steps)
        await wait(16)
      }
      await b.page.mouse.up()
    }

    await visit('input-group')
    await clickSel('#input-group [data-slot=input-group]')
    await b.page.keyboard.type('zed')
    await wait(150)
    assert.equal(await lastLog(), 'Address: zed', 'clicking the group focuses the field')

    await visit('toggle-group')
    await pressText('#toggle-group', 'Center')
    await wait(400)
    assert.equal(await lastLog(), 'Aligned center')
    assert.equal(await attr('#toggle-group [data-slot=toggle-group-item]:nth-of-type(2)', 'aria-pressed'), 'true')

    await visit('file-tree')
    const rows = await count('#file-tree [data-slot=file-tree-row]')
    await clickSel('#file-tree [data-slot=file-tree-row][data-id=src]')
    await wait(200)
    assert.ok((await count('#file-tree [data-slot=file-tree-row]')) > rows, 'the folder opens')
    await clickSel('#file-tree [data-slot=file-tree-row][data-id=main]')
    await wait(150)
    assert.match(await lastLog(), /^Opened .*main\.ts$/)

    await visit('kanban')
    const card = await box('#kanban [data-slot=kanban-card]')
    const cols = await b.page.$$('#kanban [data-slot=kanban-column]')
    const done = await cols[2].boundingBox()
    await drag({ x: card.x + card.w / 2, y: card.y + card.h / 2 }, { x: done.x + done.width / 2, y: done.y + done.height - 30 })
    await wait(500)
    assert.match(await lastLog(), /^Autumn cover shoot → /)
    assert.equal(await count('#kanban [data-slot=kanban-column]:nth-child(3) [data-slot=kanban-card]'), 2, 'the card lands in Done')
    assert.equal(await has('[data-slot=kanban-ghost]'), false, 'and the ghost is gone')

    await visit('tour')
    await pressText('#tour', 'Take the tour')
    await wait(400)
    assert.equal(await has('#tour [data-slot=tour-spotlight]'), true, 'spotlight on step one')
    assert.equal(await textOf('#tour [data-slot=tour-title]'), 'Search anything')
    await clickSel('#tour [data-slot=tour-next]'); await wait(350)
    await clickSel('#tour [data-slot=tour-next]'); await wait(350)
    assert.equal(await textOf('#tour [data-slot=tour-next]'), 'Done')
    await clickSel('#tour [data-slot=tour-next]'); await wait(300)
    assert.equal(await lastLog(), 'Tour finished')
    assert.equal(await has('#tour [data-slot=tour-card]'), false)

    await visit('toc')
    assert.equal(await textOf('#toc [data-slot=toc-link][aria-current]'), 'Introduction')
    await pressText('#toc', 'FAQ')
    await wait(1200)
    assert.equal(await textOf('#toc [data-slot=toc-link][aria-current]'), 'FAQ', 'scrolls there and marks it')
    await pressText('#toc', 'Theming')
    await wait(1400)
    assert.equal(await textOf('#toc [data-slot=toc-link][aria-current]'), 'Theming', 'the one pressed, though the end is in view too')

    await visit('timer')
    assert.equal(await textOf('#timer [data-slot=timer-text]'), '00:10')
    await clickSel('#timer [data-slot=timer-toggle]')
    await wait(1300)
    assert.notEqual(await textOf('#timer [data-slot=timer-text]'), '00:10', 'counts down')
    await pressText('#timer', 'Reset')
    await wait(150)
    assert.equal(await textOf('#timer [data-slot=timer-text]'), '00:10')

    await visit('code-block')
    assert.equal(await count('#code-block [data-slot=code-block-line][data-marked]'), 4, 'lines 6-9 are marked')
    await clickSel('#code-block [data-slot=code-block-copy]')
    await wait(200)
    assert.equal(await lastLog(), 'Copied the code')

    await visit('terminal')
    await wait(4500)
    assert.equal(await count('#terminal [data-slot=terminal-line]'), 7, 'all six lines typed, then an idle prompt')

    await visit('signature-pad')
    const pad = await box('#signature-pad canvas')
    await drag({ x: pad.x + 40, y: pad.y + pad.h / 2 }, { x: pad.x + pad.w - 40, y: pad.y + pad.h / 2 - 20 })
    await wait(150)
    assert.equal(await lastLog(), 'Signed')
    assert.ok((await sampleCanvas('#signature-pad canvas')).lit > 20, 'ink on the canvas')
    await pressText('#signature-pad', 'Clear')
    await wait(150)
    assert.equal(await lastLog(), 'Cleared')

    await visit('image-zoom')
    const img = await box('#image-zoom [data-slot=image-zoom]')
    await b.page.mouse.move(img.x + img.w / 2, img.y + img.h / 2, { steps: 6 })
    await wait(250)
    assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), true, 'the lens follows the pointer')
    for (const [shown, what] of [[false, 'a click puts it away'], [true, 'the next brings it back, without leaving the image'], [false, 'and away again']]) {
      await b.page.mouse.click(img.x + img.w / 2, img.y + img.h / 2)
      await wait(250)
      assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), shown, what)
    }
    await b.page.mouse.move(img.x + img.w / 3, img.y + img.h / 3, { steps: 3 })
    assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), false, 'moving on doesn’t bring it back by itself')
    // A finger: press and hold, move, let go.
    const cdp = await b.page.createCDPSession()
    const finger = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y }] })
    await finger('touchStart', img.x + img.w * 0.25, img.y + img.h * 0.5)
    await wait(500)
    const at = async () => { const l = await box('#image-zoom [data-slot=image-zoom-lens]'); return Math.round(((l.x + l.w / 2 - img.x) / img.w) * 100) }
    assert.ok(Math.abs((await at()) - 25) < 6, `the lens is under the finger (${await at()}%)`)
    await finger('touchMove', img.x + img.w * 0.6, img.y + img.h * 0.6)
    await finger('touchMove', img.x + img.w * 0.7, img.y + img.h * 0.7)
    await wait(500)
    assert.ok(Math.abs((await at()) - 70) < 6, `and goes along with it (${await at()}%)`)
    await finger('touchEnd')
    await wait(250)
    assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), false, 'it goes when the finger does')
    await b.page.mouse.move(2, 2, { steps: 4 })
    await wait(250)
    assert.equal(await has('#image-zoom [data-slot=image-zoom-lens]'), false)

    await visit('mini-calendar')
    const days = await b.page.$$('#mini-calendar [data-slot=mini-calendar-day]')
    const d = await days[4].boundingBox()
    await b.page.mouse.click(d.x + d.width / 2, d.y + d.height / 2)
    await wait(150)
    assert.match(await lastLog(), /^Picked \d{4}-\d{2}-\d{2}$/)
    assert.equal(await days[4].evaluate((e) => e.getAttribute('aria-pressed')), 'true')

    await visit('credit-card')
    await pressText('#credit-card', 'Show back')
    await wait(200)
    assert.equal(await has('#credit-card [data-slot=credit-card][data-flipped]'), true, 'flips to the back')

    await visit('chat')
    await clickSel('#chat [data-slot=chat-input]')
    await b.page.keyboard.type('Ship it')
    await b.page.keyboard.press('Enter')
    await wait(200)
    assert.equal(await lastLog(), 'You sent “Ship it”')

    await visit('limelight-nav')
    await clickSel('#limelight-nav [data-id=search]')
    await wait(500)
    assert.equal(await lastLog(), 'Went to search')
    const light = await box('#limelight-nav [data-slot=limelight-nav-light]')
    const tab = await box('#limelight-nav [data-id=search]')
    assert.ok(Math.abs(light.x + light.w / 2 - (tab.x + tab.w / 2)) < 3, 'the lamp glides over the tab')

    await visit('animated-tooltip')
    const p = await box('#animated-tooltip [data-slot=animated-tooltip-item]')
    await b.page.mouse.move(p.x + p.w / 2, p.y + p.h / 2, { steps: 5 })
    await wait(250)
    assert.match(await textOf('#animated-tooltip [data-slot=animated-tooltip-card]'), /Zernonia/)

    await visit('pin-list')
    const before = await count('#pin-list [data-slot=pin-list-item][data-pinned]')
    await clickSel('#pin-list [data-slot=pin-list-item]:not([data-pinned]) [data-slot=pin-list-pin]')
    await wait(600)
    assert.match(await lastLog(), /^Pinned /)
    assert.equal(await count('#pin-list [data-slot=pin-list-item][data-pinned]'), before + 1)

    await visit('editable')
    await clickSel('#editable [data-slot=editable-preview]')
    await wait(150)
    await b.page.keyboard.down('Control'); await b.page.keyboard.press('a'); await b.page.keyboard.up('Control')
    await b.page.keyboard.type('Launch plan')
    await b.page.keyboard.press('Enter')
    await wait(150)
    assert.equal(await lastLog(), 'Renamed to “Launch plan”')
    assert.equal(await textOf('#editable [data-slot=editable-preview]'), 'Launch plan')

    await visit('angle-slider')
    const dial = await box('#angle-slider [data-slot=angle-slider-dial]')
    const thumb = await box('#angle-slider [data-slot=angle-slider-thumb]')
    await drag({ x: thumb.x + thumb.w / 2, y: thumb.y + thumb.h / 2 }, { x: dial.x + dial.w / 2, y: dial.y + dial.h + 40 })
    await wait(150)
    assert.equal(await textOf('#angle-slider [data-slot=angle-slider-value]'), '180°', 'dragging below the centre points down')

    for (const c of ['data-list']) {
      await visit(c)
      assert.equal(await has(`#${c} [data-slot=${c}]`), true, `${c} renders`)
    }
    assert.deepEqual(b.errors, [])
  })
}
