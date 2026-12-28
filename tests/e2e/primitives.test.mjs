// uispace's own primitives: components that also come as parts (a Root that holds the
// controller, and parts placed freely inside it), driven with a real mouse and keyboard in all
// six frameworks through each one's "Your own layout" demo.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'

// What these tests exercise, so `vitest run --changed` runs this file when one of them changes.
import.meta.glob([
  '../../scripts/generate.mjs',
  '../../packages/core/src/components/emoji-picker.ts',
  '../../registry/emoji-picker/emoji-picker.spec.mjs',
  '../../packages/theme/src/ui-4.css',
  '../../packages/core/src/components/context-menu.ts',
  '../../registry/context-menu/context-menu.spec.mjs',
  '../../packages/theme/src/ui.css',
  '../../packages/core/src/components/editable.ts',
  '../../registry/editable/editable.spec.mjs',
  '../../packages/theme/src/controls.css',
  '../../packages/core/src/components/file-upload.ts',
  '../../registry/file-upload/file-upload.spec.mjs',
  '../../packages/core/src/components/prompt-input.ts',
  '../../registry/prompt-input/prompt-input.spec.mjs',
  '../../packages/core/src/components/sidebar.ts',
  '../../registry/sidebar/sidebar.spec.mjs',
  '../../packages/core/src/components/tour.ts',
  '../../registry/tour/tour.spec.mjs',
  '../../packages/core/src/components/kanban.ts',
  '../../registry/kanban/kanban.spec.mjs',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser() })
afterAll(() => b.close())

const kit = (fw) => {
  const p = b.page
  const visit = async (c) => {
    await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
    await p.waitForSelector('body[data-ready]')
    await p.$eval(`[id="${c}"]`, (e) => e.scrollIntoView({ block: 'center' }))
    await p.mouse.move(2, 2)
    await wait(900)
  }
  const tap = async (sel, i = 0) => {
    const at = await p.$$eval(sel, (l, i) => {
      const e = l[i]
      if (!e) return null
      e.scrollIntoView({ block: 'center' })
      const r = e.getBoundingClientRect()
      return [r.x + r.width / 2, r.y + r.height / 2]
    }, i)
    assert.ok(at, `nothing matches ${sel} [${i}]`)
    await p.mouse.click(...at)
    await wait(350)
  }
  const count = async (sel) => (await p.$$(sel)).length
  const attr = (sel, a, i = 0) => p.$$eval(sel, (l, a, i) => l[i]?.getAttribute(a) ?? null, a, i)
  return { p, visit, tap, count, attr }
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: emoji picker as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, count, attr } = kit(fw)
    await visit('emoji-picker--parts')
    const C = '[id="emoji-picker--parts"]'
    const E = `${C} [data-slot=emoji-picker`

    // The layout is the demo's: tabs below the grid, no preview.
    const order = await p.$eval(`${E}]`, (root) => ['search', 'grid', 'tabs'].map((s) => root.querySelector(`[data-slot=emoji-picker-${s}]`)).map((e) => e.getBoundingClientRect().top))
    assert.ok(order[0] < order[1] && order[1] < order[2], `search, grid, then tabs (${order.join(', ')})`)
    assert.equal(await count(`${E}-preview]`), 0, 'the preview is left out')

    // A tab still jumps to its category: the controller finds its parts wherever they are.
    await tap(`${E}-tab]`, 3)
    await wait(700)
    assert.equal(await attr(`${E}-tab]`, 'aria-current', 3), 'true', 'the tapped tab is current')

    // Search, keys and picking work through the root's delegated listeners.
    await tap(`${E}-search]`)
    await p.keyboard.type('cat')
    await wait(300)
    const found = await p.$$eval(`${E}-emoji]`, (l) => l.map((e) => e.getAttribute('aria-label')))
    assert.ok(found.length > 0 && found.every((n) => n.includes('cat')), `search shows only matches (${found.join(', ')})`)
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.equal(await p.$eval(`${E}-emoji][data-active]`, (e) => e === document.activeElement), true, 'focus follows the highlight')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.match(await p.$eval('#log', (e) => e.textContent), /Picked .+ cat/, 'Enter picks, and the root reports it')

    // The Empty part shows its own content inside the grid.
    await tap(`${E}-search]`)
    await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control')
    await p.keyboard.type('zzzz')
    await wait(300)
    const empty = await p.$eval(`${E}-empty]`, (e) => ({ text: e.textContent.trim(), inGrid: !!e.closest('[data-slot=emoji-picker-grid]') }))
    assert.equal(empty.text, 'Nothing matches. Try “cat” or “heart”.')
    assert.ok(empty.inGrid, 'the Empty sits inside the grid')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: context menu as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, count, attr } = kit(fw)
    await visit('context-menu--parts')
    const C = '[id="context-menu--parts"] [data-slot=context-menu'
    // Right-click on the target opens the written-out menu at the pointer.
    const at = await p.$eval(`${C}-target]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.click(...at, { button: 'right' })
    await wait(400)
    assert.equal(await count(`${C}-content]`), 1, 'the menu opens')
    const menu = await p.$eval(`${C}-content]`, (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y] })
    assert.ok(Math.abs(menu[0] - at[0]) < 2 && Math.abs(menu[1] - at[1]) < 2, `at the pointer (${menu} vs ${at})`)
    assert.equal(await count(`${C}-item]`), 4, 'the four written items')
    assert.equal(await count(`${C}-shortcut]`), 3, 'with their shortcuts')
    // Arrows read the items from the page and skip the disabled one.
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowDown')
    await p.keyboard.press('ArrowDown')
    await wait(150)
    assert.equal(await p.$eval(`${C}-item][data-highlighted]`, (e) => e.dataset.value), 'delete', 'Share is disabled, so the third step is Delete')
    await p.keyboard.press('ArrowUp')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.equal(await count(`${C}-content]`), 0, 'picking closes it')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Chose duplicate/, 'the root reports the value')
    // The pointer works too, and Escape closes.
    await p.mouse.click(...at, { button: 'right' })
    await wait(400)
    const del = await p.$eval(`${C}-item][data-value=delete]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    await p.mouse.move(...del)
    await wait(120)
    assert.equal(await attr(`${C}-item][data-value=delete]`, 'data-highlighted'), '', 'hover highlights')
    await p.keyboard.press('Escape')
    await wait(300)
    assert.equal(await count(`${C}-content]`), 0, 'Escape closes')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: editable as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, count } = kit(fw)
    await visit('editable--parts')
    const C = '[id="editable--parts"] [data-slot=editable'
    const before = await p.$eval(`${C}-preview]`, (e) => e.textContent.trim())
    // Edit opens the field; Save and Cancel show only while editing.
    assert.equal(await count(`${C}-submit]`), 0)
    await tap(`${C}-edit]`)
    await wait(200)
    assert.equal(await count(`${C}-input]`), 1, 'Edit opens the field')
    assert.equal(await count(`${C}-edit]`), 0, 'Edit hides while editing')
    await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control')
    await p.keyboard.type('Spring launch')
    // Cancel puts it back, even though leaving the field would save.
    await tap(`${C}-cancel]`)
    await wait(250)
    assert.equal(await p.$eval(`${C}-preview]`, (e) => e.textContent.trim()), before, 'Cancel keeps the old text')
    // Save keeps the new text and reports it.
    await tap(`${C}-preview]`)
    await wait(200)
    await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control')
    await p.keyboard.type('Spring launch')
    await tap(`${C}-submit]`)
    await wait(250)
    assert.equal(await p.$eval(`${C}-preview]`, (e) => e.textContent.trim()), 'Spring launch', 'Save keeps the new text')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Spring launch/)
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: file upload as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, count } = kit(fw)
    await visit('file-upload--parts')
    const C = '[id="file-upload--parts"] [data-slot=file-upload'
    assert.equal(await p.$eval(`${C}-browse]`, (e) => e.textContent.trim()), 'Choose files', 'the Trigger takes its own label')
    // The Trigger opens the chooser (through the root's input); the file then uploads.
    const file = join(tmpdir(), 'uispace-notes.txt')
    writeFileSync(file, 'hello')
    const [chooser] = await Promise.all([p.waitForFileChooser(), tap(`${C}-browse]`)])
    await chooser.accept([file])
    await wait(300)
    assert.equal(await count(`${C}-file]`), 1, 'the List shows the file')
    assert.equal(await p.$eval(`${C}-file] b`, (e) => e.textContent), 'uispace-notes.txt')
    await wait(2600)
    assert.equal(await p.$eval(`${C}-file]`, (e) => e.dataset.status), 'done', 'it finishes')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Uploaded uispace-notes\.txt/)
    await tap(`${C}-remove]`)
    await wait(300)
    assert.equal(await count(`${C}-file]`), 0, 'remove takes it off')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: prompt input as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, attr } = kit(fw)
    await visit('prompt-input--parts')
    const C = '[id="prompt-input--parts"] [data-slot=prompt-input'
    const tops = await p.$eval(`${C}]`, (f) => ['model', 'field', 'send'].map((s) => f.querySelector(`[data-slot=prompt-input-${s}]`).getBoundingClientRect().top))
    assert.ok(tops[0] < tops[1] && tops[1] < tops[2], `model above the message, send below (${tops})`)
    assert.equal(await attr(`${C}-send]`, 'disabled'), '', 'nothing to send yet')
    // Pick another model, then write and press Enter.
    const second = await p.$eval(`${C}-model] option:nth-child(2)`, (o) => o.value)
    await p.select(`${C}-model]`, second)
    await tap(`${C}-field]`)
    await p.keyboard.type('Plan a launch')
    await wait(150)
    assert.equal(await attr(`${C}-send]`, 'disabled'), null, 'text enables Send')
    await p.keyboard.press('Enter')
    await wait(300)
    assert.match(await p.$eval('#log', (e) => e.textContent), new RegExp(`Sent “Plan a launch” to ${second}`), 'Enter sends with the chosen model')
    assert.equal(await p.$eval(`${C}-field]`, (e) => e.value), '', 'the field clears')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: password toggle keeps an icon`, async () => {
    const { p, visit, tap } = kit(fw)
    await visit('password-input')
    const T = '#password-input [data-slot=password-input-toggle]'
    const icons = () => p.$$eval(`${T} svg`, (l) => l.filter((e) => e.checkVisibility()).length)
    assert.equal(await icons(), 1, 'one icon while hidden')
    await tap(T)
    assert.equal(await icons(), 1, 'and one while shown')
  })

  test(`${fw}: sidebar as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, count, attr } = kit(fw)
    await visit('sidebar--parts')
    const C = '[id="sidebar--parts"] [data-slot=sidebar'
    const current = () => p.$$eval(`${C}-link][aria-current], ${C}-sublink][aria-current]`, (l) => l.map((e) => (e.querySelector('[data-slot=sidebar-text]') ?? e).textContent.trim()))
    assert.deepEqual(await current(), ['Inbox'], '`value` marks Inbox')
    assert.equal(await count(`${C}-label]`), 2, 'two written groups')
    // A click moves the current page and reports it.
    await tap(`${C}-link]`, 1)
    assert.deepEqual(await current(), ['Calendar'])
    assert.match(await p.$eval('#log', (e) => e.textContent), /Opened calendar/)
    // Projects unfolds to its SubItems, which are reachable only while open.
    assert.equal(await p.$eval(`${C}-sub]`, (e) => e.inert), true, 'closed sub-menus are inert')
    await tap(`${C}-link][aria-expanded]`)
    await wait(350)
    assert.equal(await attr(`${C}-link][aria-expanded]`, 'aria-expanded'), 'true')
    assert.equal(await p.$eval(`${C}-sub]`, (e) => e.inert), false)
    await tap(`${C}-sublink]`, 1)
    assert.deepEqual(await current(), ['Launch'])
    // The pill sits on the current page.
    await wait(500)
    const [pill, link] = await p.$eval(`${C}]`, (root) => [root.querySelector('[data-slot=sidebar-pill]'), root.querySelector('[data-slot=sidebar-sublink][aria-current]')].map((e) => Math.round(e.getBoundingClientRect().top)))
    assert.ok(Math.abs(pill - link) <= 1, `the pill follows (${pill} vs ${link})`)
    // The Trigger collapses it to icons.
    await tap(`${C}-toggle]`)
    assert.equal(await attr(`${C}]`, 'data-collapsed'), '', 'collapsed')
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: tour as parts`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, tap, count } = kit(fw)
    await visit('tour--parts')
    const C = '[id="tour--parts"] [data-slot=tour'
    assert.equal(await p.$eval(`${C}-start]`, (e) => e.textContent.trim()), 'Show me around')
    await tap(`${C}-start]`)
    await wait(700)
    assert.equal(await count(`${C}-card]`), 1, 'Start opens the card')
    assert.equal(await count(`${C}-start]`), 0, 'and hides itself')
    const order = await p.$eval(`${C}-card]`, (c) => [...c.querySelectorAll('[data-slot]')].map((e) => e.dataset.slot).filter((x) => ['tour-title', 'tour-count'].includes(x)))
    assert.deepEqual(order, ['tour-title', 'tour-count'], 'the written order: title first, count by the buttons')
    assert.equal(await count(`${C}-back]`), 0, 'no Back on the first step')
    const first = await p.$eval(`${C}-title]`, (e) => e.textContent)
    // Continue steps on, and the spotlight moves to the next target.
    const spot = () => p.$eval(`${C}-spotlight]`, (e) => Math.round(e.getBoundingClientRect().left))
    const at = await spot()
    await tap(`${C}-next]`)
    await wait(900)
    assert.notEqual(await p.$eval(`${C}-title]`, (e) => e.textContent), first, 'the next step')
    assert.notEqual(await spot(), at, 'the spotlight glides to its target')
    assert.equal(await p.$eval(`${C}-count]`, (e) => e.textContent.trim()), '2 of 3')
    await tap(`${C}-skip]`)
    await wait(300)
    assert.equal(await count(`${C}-card]`), 0, 'Skip ends it')
    assert.match(await p.$eval('#log', (e) => e.textContent), /Tour skipped/)
    assert.deepEqual(b.errors, [])
  })
}

for (const fw of FRAMEWORKS) {
  test(`${fw}: kanban with its own cards`, async () => {
    b.errors.length = 0
    await b.page.setViewport({ width: 1200, height: 900 })
    const { p, visit, count } = kit(fw)
    await visit('kanban--own-cards')
    const C = '[id="kanban--own-cards"] [data-slot=kanban'
    assert.equal(await count('[id="kanban--own-cards"] .kanban-own-meta'), 5, 'every card is drawn by the card slot')
    assert.equal(await count('[id="kanban--own-cards"] .kanban-own-head'), 3, 'and every head by the header slot')
    assert.equal(await p.$eval('[id="kanban--own-cards"] .kanban-own-meta', (e) => e.textContent), 'Photo#k1', 'with the card it was given')
    // Dragging still moves the data, and the moved card keeps its own look.
    const card = await p.$eval(`${C}-card]`, (e) => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } })
    const done = await p.$$eval(`${C}-column]`, (l) => { const r = l[2].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.bottom - 30 } })
    await p.mouse.move(card.x, card.y)
    await p.mouse.down()
    for (let i = 1; i <= 14; i++) {
      await p.mouse.move(card.x + ((done.x - card.x) * i) / 14, card.y + ((done.y - card.y) * i) / 14)
      await wait(16)
    }
    await p.mouse.up()
    await wait(600)
    assert.match(await p.$eval('#log', (e) => e.textContent), /Autumn cover shoot → done/)
    assert.equal(await count(`${C}-column]:nth-child(3) [data-slot=kanban-card]`), 2, 'the card lands in Done')
    assert.equal(await p.$$eval(`${C}-column]:nth-child(3) .kanban-own-head + [data-slot=kanban-count]`, (l) => l[0]?.textContent), '2', 'the header slot gets the new count')
    assert.equal(await count(`${C}-column]:nth-child(3) .kanban-own-meta`), 2, 'drawn by the slot after the move too')
    assert.deepEqual(b.errors, [])
  })
}
