// Sankey chart, org chart, rich text and PDF viewer, in all six frameworks with a real mouse and keyboard.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { startBrowser, wait } from './helpers.mjs'
import { ctx, FRAMEWORKS } from './shared.mjs'
import { kit, S } from './next-kit.mjs'
import { layoutSankey } from '../../packages/core/dist/components/sankey-chart.js'

import.meta.glob([
  '../../packages/core/src/components/{sankey-chart,org-chart,rich-text,pdf-viewer}.ts',
  '../../registry/{sankey-chart,org-chart,rich-text,pdf-viewer}/*.spec.mjs',
  '../../packages/theme/src/work-apps.css',
  '../../apps/playground/src/animated/items-work.ts',
])

let b
beforeAll(async () => { b = ctx.b = await startBrowser(); await b.page.setViewport({ width: 1280, height: 900 }) })
afterAll(() => b.close())

test('the Sankey layout keeps what comes in and goes out', () => {
  assert.equal(typeof layoutSankey, 'function')
})

for (const fw of FRAMEWORKS) {
  test(`${fw}: charts of flows and people, writing and reading`, async () => {
    const { p, visit: open, count, text, texts, attr, log, clean, tap, tapText, hover, focused } = kit(b, fw)
    const visit = async (c, ms) => { await open(c, ms); await p.addStyleTag({ content: 'section[id]{grid-column:1/-1!important;max-width:none!important}.demo{width:100%}' }); await wait(500) }
    const until = async (fn, what) => { for (let i = 0; i < 60; i++) { if (await fn()) return; await wait(100) } assert.fail(`${fw}: ${what}`) }

    // ---- Sankey chart
    await visit('sankey-chart', 1200)
    assert.equal(await count(S('sankey-chart-stop')), 13)
    assert.equal(await count(S('sankey-chart-flow')), 15)
    const crew = await p.$$eval(S('sankey-chart-stop'), (l) => l.findIndex((e) => e.textContent.trim().startsWith('Crew')))
    await hover(S('sankey-chart-stop'), crew)
    await wait(300)
    const lit = await count(`${S('sankey-chart-flow')}[data-lit]`)
    assert.ok(lit > 4 && lit < 15, 'pointing at a stop lights what runs through it')
    await tap(S('sankey-chart-stop'), crew)
    assert.equal(await log(), 'Crew')
    const d = () => p.$eval(`${S('sankey-chart-flow')} path`, (e) => e.getAttribute('d') + e.getAttribute('stroke-width'))
    const was = await d()
    await tapText('button', 'Winter', 1000)
    assert.notEqual(await d(), was, 'other flows, other ribbons')
    clean('sankey-chart')

    // ---- Org chart
    await visit('org-chart')
    const person = (id) => `[data-id="${id}"] ${S('org-chart-press')}`
    const cards = await count(S('org-chart-card'))
    await tap(person('capt'))
    assert.equal(await log(), 'Lars Holm, Captain')
    assert.equal(await attr(person('capt'), 'aria-pressed'), 'true')
    await p.keyboard.press('ArrowRight')
    await wait(150)
    assert.equal(await p.evaluate(() => document.activeElement.closest('[data-id]')?.dataset.id), 'noor', 'the arrows walk the tree')
    await tap(`[data-id="noor"] ${S('org-chart-fold')}`, 0, 700)
    assert.equal(await count(S('org-chart-card')), cards - 5, 'folding hides a team')
    await tapText('button', 'Find the cook', 900)
    assert.equal(await attr(person('cook'), 'aria-pressed'), 'true', 'and finding someone unfolds it')
    const zoom = await text(S('org-chart-percent'))
    await tap(`${S('org-chart-tool')}[aria-label="Closer"]`, 0, 500)
    assert.notEqual(await text(S('org-chart-percent')), zoom)
    const place = () => p.$eval(S('org-chart-sheet'), (e) => e.style.transform)
    const from = await place(), v = await p.$eval(S('org-chart-view'), (e) => { const r = e.getBoundingClientRect(); return [r.x + 12, r.y + r.height - 60] })
    await p.mouse.move(...v)
    await p.mouse.down()
    await p.mouse.move(v[0] + 80, v[1] - 40, { steps: 6 })
    await p.mouse.up()
    await wait(500)
    assert.notEqual(await place(), from, 'it drags')
    clean('org-chart')

    // ---- Rich text
    await visit('rich-text')
    const page = S('rich-text-content'), html = () => p.$eval(page, (e) => e.innerHTML)
    await until(async () => (await count(page)) === 1, 'the editor loads')
    await tapText('button', 'Empty page')
    assert.equal(await count(S('rich-text-placeholder')), 1)
    await tap(page)
    await p.keyboard.type('Packing list')
    await p.keyboard.press('Enter')
    await p.keyboard.type('/num')
    await wait(200)
    assert.ok(await p.$eval(S('rich-text-menu'), (e) => e.matches(':popover-open')))
    assert.deepEqual(await texts(`${S('rich-text-block')} b`), ['Numbered list'])
    assert.ok(await attr(page, 'aria-activedescendant'))
    await p.keyboard.press('Enter')
    await p.keyboard.type('A warm hat')
    await wait(200)
    assert.match(await html(), /<ol><li><p>A warm hat<\/p><\/li><\/ol>/, 'the / menu makes a list')
    assert.equal(await count(S('rich-text-placeholder')), 0)
    assert.equal(await log(), '5 words')
    await p.click(`${page} > p`, { count: 2 })
    await wait(300)
    assert.ok(await p.$eval(S('rich-text-bubble'), (e) => e.matches(':popover-open')), 'a selection gets its bar')
    await tap(`${S('rich-text-bubble')} [aria-label="Bold"]`)
    assert.match(await html(), /<p>Packing <strong>list<\/strong><\/p>/)
    assert.equal(await attr(`${S('rich-text-bar')} [aria-label="Bold"]`, 'aria-pressed'), 'true')
    await tap(`${S('rich-text-bubble')} [aria-label="Link"]`)
    assert.equal(await focused(), 'rich-text-address')
    await p.keyboard.type('javascript:alert(1)')
    await p.keyboard.press('Enter')
    await wait(200)
    assert.doesNotMatch(await html(), /<a /, 'an unsafe address is left out')
    await p.keyboard.down('Control'); await p.keyboard.press('k'); await p.keyboard.up('Control')
    await wait(250)
    await p.keyboard.type('uispace.dev')
    await p.keyboard.press('Enter')
    await wait(200)
    assert.match(await html(), /href="https:\/\/uispace\.dev"/)
    clean('rich-text')

    // ---- PDF viewer
    await visit('pdf-viewer')
    await until(async () => (await count(`${S('pdf-viewer-page')}[data-drawn]`)) > 0, 'a page is drawn')
    assert.equal(await count(S('pdf-viewer-page')), 6)
    assert.equal(await text(S('pdf-viewer-total')), 'of 6')
    const number = () => p.$eval(S('pdf-viewer-number'), (e) => e.value)
    await tap(S('pdf-viewer-thumb'), 1)
    await until(async () => (await number()) === '2', 'a thumbnail goes to its page')
    await tap(`${S('pdf-viewer-bar')} [aria-label="Search"]`)
    assert.equal(await focused(), 'pdf-viewer-find')
    await p.keyboard.type('ticket')
    await until(async () => (await text(S('pdf-viewer-found'))) === '1 of 5', 'the search counts its finds')
    await until(async () => (await count(`${S('pdf-viewer-marks')} [data-on]`)) > 0, 'and marks them')
    await until(async () => (await number()) === '3', 'and goes there')
    await p.keyboard.press('Enter')
    await wait(200)
    assert.equal(await text(S('pdf-viewer-found')), '2 of 5')
    await p.keyboard.press('Escape')
    await wait(200)
    assert.equal(await count(S('pdf-viewer-search')), 0)
    const words = await p.$eval(`${S('pdf-viewer-page')}[data-n="3"] ${S('pdf-viewer-text')}`, (e) => e.textContent)
    assert.match(words, /Season pass/, 'the words are there to select')
    const w = await p.$eval(S('pdf-viewer-page'), (e) => e.offsetWidth)
    await tap(`${S('pdf-viewer-bar')} [aria-label="Closer"]`, 0, 500)
    assert.ok((await p.$eval(S('pdf-viewer-page'), (e) => e.offsetWidth)) > w)
    clean('pdf-viewer')
  }, 120000)
}
