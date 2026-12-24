// UI components: alert, badge, breadcrumb, card, kbd, skeleton, select, time, clipboard, status, table, QR, context menu, driven with a real mouse in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait, drag, translateX } from './helpers.mjs'
import { ctx, FRAMEWORKS, button, click, lastLog, settle, pressText, sampleCanvas, differs, box } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../packages/core/src/components/alert.ts',
  '../../packages/core/src/components/badge.ts',
  '../../packages/core/src/components/breadcrumb.ts',
  '../../packages/core/src/components/card.ts',
  '../../packages/core/src/components/clipboard.ts',
  '../../packages/core/src/components/context-menu.ts',
  '../../packages/core/src/components/data-table.ts',
  '../../packages/core/src/components/empty.ts',
  '../../packages/core/src/components/kbd.ts',
  '../../packages/core/src/components/native-select.ts',
  '../../packages/core/src/components/qr-code.ts',
  '../../packages/core/src/components/relative-time.ts',
  '../../packages/core/src/components/skeleton.ts',
  '../../packages/core/src/components/status.ts',
  '../../packages/theme/src/charts.css',
  '../../packages/theme/src/controls.css',
  '../../packages/theme/src/data.css',
  '../../packages/theme/src/extras.css',
  '../../packages/theme/src/ui.css',
  '../../registry/alert/alert.spec.mjs',
  '../../registry/badge/badge.spec.mjs',
  '../../registry/breadcrumb/breadcrumb.spec.mjs',
  '../../registry/card/card.spec.mjs',
  '../../registry/clipboard/clipboard.spec.mjs',
  '../../registry/context-menu/context-menu.spec.mjs',
  '../../registry/data-table/data-table.spec.mjs',
  '../../registry/empty/empty.spec.mjs',
  '../../registry/kbd/kbd.spec.mjs',
  '../../registry/native-select/native-select.spec.mjs',
  '../../registry/qr-code/qr-code.spec.mjs',
  '../../registry/relative-time/relative-time.spec.mjs',
  '../../registry/skeleton/skeleton.spec.mjs',
  '../../registry/status/status.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

for (const fw of FRAMEWORKS) {
  test(`${fw}: UI components (alert, badge, breadcrumb, card, kbd, skeleton, select, time, clipboard, status, table, QR, context menu…)`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1300, height: 900 })
    const visit = async (c) => {
      await b.page.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await b.page.waitForSelector('body[data-ready]')
      await b.page.mouse.move(2, 2)
      await wait(200)
    }
    const attr = (sel, name) => b.page.$eval(sel, (e, name) => e.getAttribute(name), name)
    const textOf = (sel) => b.page.$eval(sel, (e) => e.textContent.trim())
    const has = async (sel) => !!(await b.page.$(sel))
    const clickSel = async (sel) => { const r = await box(sel); await b.page.mouse.click(r.x + r.w / 2, r.y + r.h / 2) }

    await visit('alert')
    assert.equal(await attr('#alert [data-slot=alert]', 'data-variant'), 'info')
    await pressText('#alert', 'Next tone')
    await wait(100)
    assert.equal(await attr('#alert [data-slot=alert]', 'data-variant'), 'success')
    assert.equal(await textOf('#alert [data-slot=alert-title]'), 'Your train is on time')

    await visit('badge')
    await pressText('#badge', 'Next variant')
    await wait(100)
    assert.equal(await attr('#badge [data-slot=badge]', 'data-variant'), 'outline')

    await visit('breadcrumb')
    assert.equal(await textOf('#breadcrumb [aria-current=page]'), 'Kyoto')
    assert.equal((await b.page.$$('#breadcrumb [data-slot=breadcrumb-item]')).length, 4, 'the middle folds away')
    await clickSel('#breadcrumb [data-slot=breadcrumb-ellipsis]')
    await wait(100)
    assert.equal((await b.page.$$('#breadcrumb [data-slot=breadcrumb-item]')).length, 5, 'and unfolds on click')

    await visit('card')
    assert.equal(await textOf('#card [data-slot=card-title]'), 'Cabin in Lofoten')
    assert.equal(await has('#card [data-slot=card-footer]:not([data-us-empty])'), true)

    await visit('empty')
    assert.equal(await textOf('#empty [data-slot=empty-title]'), 'No photos yet')

    await visit('kbd')
    assert.deepEqual(await b.page.$$eval('#kbd kbd', (l) => l.map((k) => k.textContent)), ['⇧', 'K'])
    await b.page.keyboard.down('Shift')
    await b.page.keyboard.press('K')
    await wait(50)
    assert.equal(await has('#kbd [data-slot=kbd-group][data-pressed]'), true, 'keys press down with the shortcut')
    await b.page.keyboard.up('Shift')

    await visit('skeleton')
    assert.equal(await has('#skeleton [data-slot=skeleton-placeholder]'), true)
    await pressText('#skeleton', 'Toggle loading')
    await wait(100)
    assert.equal(await has('#skeleton [data-slot=skeleton-content]'), true, 'content replaces the placeholder')
    assert.equal(await attr('#skeleton [data-slot=skeleton-block]', 'aria-busy'), 'false')

    await visit('native-select')
    await clickSel('#native-select select')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('Enter')
    await wait(150)
    assert.match(await lastLog(), /^Picked /)

    await visit('relative-time')
    assert.equal(await textOf('#relative-time time'), 'now')
    await pressText('#relative-time', '3 h ago')
    await wait(500)
    assert.equal(await textOf('#relative-time time'), '3 hours ago')

    await visit('clipboard')
    await clickSel('#clipboard [data-slot=clipboard-button]')
    await wait(200)
    assert.equal(await has('#clipboard [data-slot=clipboard][data-copied]'), true, 'shows it copied')
    assert.equal(await lastLog(), 'Copied “pnpm add @uispace/react”')

    await visit('status')
    await pressText('#status', 'Next state')
    await wait(100)
    assert.equal(await textOf('#status [data-slot=status-label]'), 'Degraded')

    await visit('data-table')
    const names = () => b.page.$$eval('#data-table tbody tr', (l) => l.map((r) => r.cells[0].textContent.trim()))
    const size = await b.page.$$eval('#data-table [data-slot=data-table-sort]', (l) => l.findIndex((e) => e.textContent.includes('From')))
    const sortButtons = await b.page.$$('#data-table [data-slot=data-table-sort]')
    const sb = await sortButtons[size].boundingBox()
    await b.page.mouse.click(sb.x + sb.width / 2, sb.y + sb.height / 2)
    await wait(700)
    assert.deepEqual(await names(), ['🏺 Marrakesh', '🍋 Lisbon', '🌵 Oaxaca', '🌋 Reykjavík', '🍁 Kyoto'], 'sorted by size')
    assert.equal(await lastLog(), 'Sorted by size, ascending')
    await b.page.mouse.click(sb.x + sb.width / 2, sb.y + sb.height / 2)
    await wait(700)
    assert.deepEqual(await names(), ['🍁 Kyoto', '🌋 Reykjavík', '🌵 Oaxaca', '🍋 Lisbon', '🏺 Marrakesh'], 'then reversed')
    const offsets = await b.page.$$eval('#data-table tbody tr', (l) => l.map((r) => Math.abs(new DOMMatrix(getComputedStyle(r).transform).m42)))
    assert.ok(offsets.every((o) => o < 0.5), `rows settle in place (${offsets})`)

    await visit('qr-code')
    await wait(900)
    const q = await sampleCanvas('#qr-code canvas')
    assert.ok(q.lit > 200, `QR drawn (${q.lit})`)
    await pressText('#qr-code', 'Change link')
    await wait(900)
    assert.ok(differs(q, await sampleCanvas('#qr-code canvas')) > 20, 'redraws for a new value')

    await visit('context-menu')
    const t = await box('#context-menu [data-slot=context-menu-target]')
    await b.page.mouse.click(t.x + t.w / 2, t.y + t.h / 2, { button: 'right' })
    await wait(250)
    assert.equal(await has('[data-slot=context-menu-content]'), true, 'right-click opens the menu')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('ArrowDown')
    await b.page.keyboard.press('Enter')
    await wait(150)
    assert.equal(await lastLog(), 'Chose Reload')
    assert.equal(await has('[data-slot=context-menu-content]'), false, 'and closes')
    await b.page.mouse.click(t.x + 20, t.y + 20, { button: 'right' })
    await wait(250)
    await clickSel('[data-slot=context-menu-item][data-danger]')
    await wait(150)
    assert.equal(await lastLog(), 'Chose Delete')
    await b.page.mouse.click(t.x + 20, t.y + 20, { button: 'right' })
    await wait(250)
    await b.page.mouse.click(5, 5)
    await wait(150)
    assert.equal(await has('[data-slot=context-menu-content]'), false, 'clicking away closes it')

    for (const c of ['button-group', 'item', 'aspect-ratio', 'spinner', 'announcement', 'prose']) {
      await visit(c)
      assert.equal(await has(`#${c} [data-slot=${c}]`), true, `${c} renders`)
    }
    assert.deepEqual(b.errors, [])
  })
}
