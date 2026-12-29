// The polish skill's script finds what is wrong with the three before screens and nothing in the
// after ones, and the after screens do what the page says they do.
import { test, beforeAll, afterAll } from 'vitest'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { execFile } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { startBrowser, wait } from './helpers.mjs'

import.meta.glob(['../../skills/uispace-polish/scripts/*.mjs', '../../apps/site/public/polish/*/*.html'], { query: '?raw' })

const root = join(import.meta.dirname, '../..')
let b, server, at
beforeAll(async () => {
  server = createServer((q, r) => { try { const p = new URL(q.url, 'http://x').pathname; const d = readFileSync(join(root, 'apps/site/public', p)); r.setHeader('content-type', { '.html': 'text/html', '.woff2': 'font/woff2' }[extname(p)] ?? 'text/plain'); r.end(d) } catch { r.statusCode = 404; r.end() } })
  await new Promise((ok) => server.listen(0, ok))
  at = `http://localhost:${server.address().port}/polish`
  b = await startBrowser()
  await b.page.setViewport({ width: 900, height: 800 })
})
afterAll(async () => { await b.close(); server.close() })

const measure = (urls, name) => new Promise((ok) => {
  const out = mkdtempSync(join(tmpdir(), 'polish-'))
  execFile('node', [join(root, 'skills/uispace-polish/scripts/measure.mjs'), ...urls, `--out=${out}`, `--name=${name}`], { cwd: root, maxBuffer: 1e7 }, (e, _, err) => ok({ code: e?.code ?? 0, err, pages: e ? [] : JSON.parse(readFileSync(join(out, `${name}.json`), 'utf8')) }))
})
const active = () => b.page.evaluate(() => document.activeElement.ariaLabel || document.activeElement.id)

test('it finds the faults, and none once they are fixed', async () => {
  const screens = ['team', 'orders', 'checkout']
  const before = await measure(screens.map((s) => `${at}/${s}/before.html`), 'before')
  const data = JSON.parse(readFileSync(join(root, 'apps/site/data/polish.json'), 'utf8'))
  before.pages.forEach((p, i) => {
    const n = data[screens[i]].before
    assert.equal(p.found.length, n.high + n.medium + n.low, `${screens[i]}: the page shows the real count (node scripts/polish.mjs)`)
  })
  const after = await measure(screens.map((s) => `${at}/${s}/after.html`), 'after')
  for (const p of after.pages) assert.deepEqual(p.found, [], p.url)
})

test('an address that is not there is not a clean page', async () => {
  const r = await measure([`${at}/nope.html`], 'x')
  assert.equal(r.code, 1)
  assert.match(r.err, /answered 404/)
})

test('team: the menu takes the keyboard, and a removal can be undone', async () => {
  const p = b.page
  await p.goto(`${at}/team/after.html`)
  await p.click('.row:nth-child(2) .trigger')
  await p.keyboard.press('ArrowDown')
  await p.keyboard.press('Enter')
  assert.equal(await active(), 'Role of Tomás Rivera: Editor')
  await p.click('.row:nth-child(3) .icon')
  await wait(500)
  assert.equal(await active(), 'Remove Jonah Weiss')
  await p.click('.note button')
  assert.equal(await active(), 'Remove Hana Sato')
  assert.equal((await p.$$('.row')).length, 4)
})

test('checkout: errors say what to do, and it pays once', async () => {
  const p = b.page
  await p.goto(`${at}/checkout/after.html`)
  await p.click('#pay')
  assert.equal(await active(), 'name')
  await p.type('#name', 'Ada')
  await p.type('#card', '424242424242')
  await p.keyboard.press('Tab')
  assert.equal(await p.$eval('#card-e', (e) => e.textContent), 'A card number has 16 digits. This has 12.')
  await p.focus('#card')
  await p.keyboard.press('End')
  await p.keyboard.type('4242')
  await p.type('#exp', '0429')
  await p.type('#cvc', '123')
  await p.click('#pay')
  await wait(2000)
  assert.equal(await p.$eval('#pay', (e) => e.textContent), 'Paid')
})
