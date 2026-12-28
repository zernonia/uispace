// The sidebar, driven with a real mouse and keyboard in all six frameworks.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'

import.meta.glob(['../../packages/core/src/components/sidebar.ts', '../../registry/sidebar/sidebar.spec.mjs', '../../registry/_app-page.mjs', '../../packages/theme/src/sidebar.css', '../../apps/playground/src/animated/items-sidebar.ts'])

let b
beforeAll(async () => { b = await startBrowser() })
afterAll(() => b.close())
const S = (n) => `[data-slot=sidebar-${n}]`

for (const fw of ['react', 'vue', 'svelte', 'solid', 'angular', 'web']) {
  test(`${fw}: sidebar`, async () => {
    const p = b.page
    const visit = async (c, width = 1200) => {
      b.errors.length = 0
      await p.setViewport({ width, height: 860 })
      await p.mouse.move(2, 2)
      await p.goto(b.url(`components.html?fw=${fw}&c=${c}`))
      await p.waitForSelector('body[data-ready]')
      await wait(700)
    }
    const at = async (sel, i = 0) => {
      const r = await p.$$eval(sel, (l, i) => { const e = l.filter((x) => x.checkVisibility()).at(i)?.getBoundingClientRect(); return e && [e.x + e.width / 2, e.y + e.height / 2] }, i)
      assert.ok(r, `${sel} is there`)
      return r
    }
    const over = async (sel, i) => { const [x, y] = await at(sel, i); await p.mouse.move(x - 2, y - 2); await p.mouse.move(x, y, { steps: 3 }); await wait(350) }
    const tap = async (sel, i) => { await over(sel, i); await p.mouse.down(); await p.mouse.up(); await wait(450) }
    const get = (sel, name) => p.$eval(sel, (e, n) => e.getAttribute(n), name)
    const title = () => p.$eval('.app-top b', (e) => e.textContent.trim())
    const shown = (sel) => p.$$eval(sel, (l) => l.filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => (e.querySelector('[data-slot=sidebar-text]') ?? e).textContent.trim()))
    const log = () => p.$eval('#log', (e) => e.textContent)
    const width = () => p.$eval('[data-slot=sidebar]', (e) => e.offsetWidth)
    const active = () => p.evaluate(() => (document.activeElement.querySelector?.('[data-slot=sidebar-text]') ?? document.activeElement).textContent.trim())

    // Choosing a page: the page's heading follows, and so does the pill.
    await visit('sidebar')
    await tap(S('link'), 2)
    assert.equal(await title(), 'Calendar')
    const [pill, link] = await p.$eval('[data-slot=sidebar]', (r) => ['[data-slot=sidebar-pill]', '[data-slot=sidebar-link][aria-current]'].map((s) => Math.round(r.querySelector(s).getBoundingClientRect().top)))
    assert.ok(Math.abs(pill - link) <= 1, 'the pill is on it')

    // The workspace menu.
    await tap('[data-part=sidebar-switch]', 0)
    assert.equal((await shown('[data-part=sidebar-choice] b')).length, 3)
    await tap('[data-part=sidebar-choice]', 1)
    assert.match(await log(), /Moved to tidepool/)
    assert.equal(await p.$eval(`${S('head')} ${S('who')} b`, (e) => e.textContent), 'Tidepool')

    // The filter, and Enter for the first match.
    await tap(`${S('search')} input`)
    await p.keyboard.type('reb')
    await wait(400)
    assert.deepEqual(await shown(S('link')), ['Projects'])
    assert.deepEqual(await shown(S('sublink')), ['Rebrand'], 'a match below opens its item')
    await p.keyboard.type('zz')
    await wait(200)
    assert.deepEqual(await shown(S('empty')), ['Nothing found'])
    await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace')
    await wait(200)
    await p.keyboard.press('Enter')
    await wait(400)
    assert.equal(await title(), 'Rebrand')
    assert.equal(await p.$eval(`${S('search')} input`, (e) => e.value), '', 'and the field is clear again')

    // The keyboard: arrows walk the links, right opens a sub-menu, left closes it.
    await p.$$eval(S('link'), (l) => l[2].focus())
    await p.keyboard.press('ArrowDown')
    assert.equal(await active(), 'Projects')
    if ((await get(`${S('link')}[aria-expanded]`, 'aria-expanded')) === 'true') { await p.keyboard.press('ArrowLeft'); await wait(300) }
    await p.keyboard.press('ArrowRight'); await wait(350)
    assert.equal(await get(`${S('link')}[aria-expanded]`, 'aria-expanded'), 'true')
    await p.keyboard.press('ArrowDown')
    assert.equal(await active(), 'Harbour site')
    await p.keyboard.press('ArrowLeft'); await wait(350)
    assert.equal(await active(), 'Projects')
    assert.equal(await get(`${S('link')}[aria-expanded]`, 'aria-expanded'), 'false')

    // The edge: it resizes, stops at its limits, and folds to icons well past the smallest.
    const drag = async (dx) => { const [x, y] = await at(S('rail')); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx, y, { steps: 10 }); await wait(60); await p.mouse.up(); await wait(450) }
    const was = await width()
    await drag(60)
    assert.ok(Math.abs((await width()) - was - 60) <= 2, `60px wider (${was} to ${await width()})`)
    await drag(400)
    assert.equal(await width(), 420, 'no wider than maxWidth')
    await drag(-330)
    assert.equal(await get('[data-slot=sidebar]', 'data-collapsed'), '', 'folded')

    // As icons: names on hover, and the sub-menu beside its item.
    await over(S('link'), 1)
    assert.deepEqual(await shown(S('tip')), ['Inbox'])
    await over(S('link'), 3)
    assert.deepEqual(await shown(S('sublink')), ['Harbour site', 'Mobile app', 'Rebrand'])
    await tap(S('sublink'), 1)
    assert.equal(await title(), 'Mobile app')
    assert.deepEqual(await shown(S('sublink')), [], 'and it closes')
    await tap(S('search'))
    assert.equal(await get('[data-slot=sidebar]', 'data-collapsed'), null, 'the search opens it')
    assert.deepEqual(b.errors, [])

    // Hidden: the pointer at the edge brings it out, away from it it goes; the shortcut keeps it.
    await visit('sidebar--hidden')
    const state = () => get('[data-slot=sidebar]', 'data-hidden')
    assert.equal(await state(), 'away')
    const [left, top] = await p.$eval('.scene-app', (e) => { const r = e.getBoundingClientRect(); return [r.x, r.y] })
    await p.mouse.move(left + 300, top + 200)
    await p.mouse.move(left + 4, top + 200, { steps: 5 }); await wait(500)
    assert.equal(await state(), 'peek')
    await p.mouse.move(left + 500, top + 200, { steps: 5 }); await wait(600)
    assert.equal(await state(), 'away')
    await p.keyboard.down('Control'); await p.keyboard.press('b'); await p.keyboard.up('Control'); await wait(400)
    assert.equal(await state(), null, 'shown for good')
    assert.equal(await get(S('open'), 'aria-expanded'), 'true')
    await tap(S('toggle'))
    assert.equal(await state(), 'away')
    assert.equal(await p.evaluate(() => document.activeElement.dataset.slot), 'sidebar-open', 'the focus goes to the button that brings it back')
    assert.deepEqual(b.errors, [])

    // Pages inside pages.
    await visit('sidebar--drill')
    await tap(S('link'), 0)
    assert.deepEqual(await shown(S('link')), [], 'the list has moved out')
    assert.deepEqual(await shown(S('back')), ['Account'])
    await tap(S('sublink'), 1)
    assert.equal(await title(), 'Email addresses')
    await tap(S('back'))
    assert.ok((await shown(S('link'))).includes('Account'))
    assert.deepEqual(b.errors, [])

    // Groups fold; an item has a button of its own.
    await visit('sidebar--chat')
    await tap(S('label'), 0)
    assert.equal(await get(S('label'), 'aria-expanded'), 'false')
    assert.equal(await p.$eval(S('list'), (e) => e.inert && e.offsetHeight < 2), true, 'folded and out of reach')
    await tap(S('label'), 0)
    await over(S('link'), 1)
    await tap(S('action'), 1)
    assert.match(await log(), /Chose design/)
    assert.deepEqual(b.errors, [])

    // Links are links.
    await visit('sidebar--links')
    await tap(`a${S('link')}`, 0)
    assert.match(await log(), /router goes to #overview/)
    assert.doesNotMatch(p.url(), /#/, 'preventDefault keeps the browser where it is')
    assert.equal(await title(), 'Overview')
    assert.deepEqual(b.errors, [])

    // A drawer over the page.
    await visit('sidebar--drawer', 420)
    assert.equal(await get('[data-slot=sidebar]', 'data-drawer'), 'closed')
    await tap(S('open'))
    assert.equal(await get('[data-slot=sidebar]', 'data-drawer'), 'open')
    await p.keyboard.press('Escape'); await wait(350)
    assert.equal(await get('[data-slot=sidebar]', 'data-drawer'), 'closed')
    assert.equal(await p.evaluate(() => document.activeElement.dataset.slot), 'sidebar-open')
    await tap(S('open'))
    await tap(S('link'), 0)
    assert.equal(await get('[data-slot=sidebar]', 'data-drawer'), 'closed', 'choosing a page puts it away')
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'nothing scrolls sideways')
    assert.deepEqual(b.errors, [])
  }, 240000)
}
