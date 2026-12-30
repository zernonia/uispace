#!/usr/bin/env node
// Runs one list of checks on the original and on each port, with a real mouse and keyboard, and compares a picture of them.
//   node run.mjs checks.mjs react=http://localhost:5173/?fw=react vue=http://localhost:5173/?fw=vue
// The original comes first. How to write the checks and the page: references/checks-example.mjs, references/page.md
import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { launch, open, wait } from './browser.mjs'
const [file, ...pages] = process.argv.slice(2)
if (!file || !pages.length || pages.some((p) => !/^[\w-]+=https?:/.test(p))) { console.error('Usage: node run.mjs <checks.mjs> <name>=<address> [<name>=<address> ...]'); process.exit(1) }
const checks = (await import(pathToFileURL(resolve(file)).href)).default, dir = resolve('.port'); mkdirSync(dir, { recursive: true })
const b = await launch(), pictures = []; let bad = 0

for (const entry of pages) {
  const at = entry.indexOf('='), name = entry.slice(0, at), url = entry.slice(at + 1), fails = []
  for (const [what, props, run] of checks) {
    const { page, close } = await open(b, { width: 700, height: 500 }), thrown = []
    page.on('pageerror', (e) => thrown.push(String(e.message).split('\n')[0]))
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) thrown.push(m.text().split('\n')[0]) })
    const middle = (sel) => page.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
    const lab = (method, ...a) => page.evaluate(([m, a]) => window.lab[m](...a), [method, a]).then(() => wait(60))
    const t = {
      page, wait,
      is(got, want) { if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`got ${JSON.stringify(got)}, not ${JSON.stringify(want)}`) },
      text: (sel) => page.$eval(sel, (e) => e.textContent.trim()),
      attr: (sel, k) => page.$eval(sel, (e, k) => e.getAttribute(k), k),
      count: (sel) => page.$$eval(sel, (l) => l.length),
      async down(sel) { await page.mouse.move(...(await middle(sel))); await page.mouse.down() },
      up: () => page.mouse.up(), away: () => page.mouse.move(690, 490),
      async press(sel) { await t.down(sel); await t.up(); await wait(50) },
      focus: (sel) => page.focus(sel),
      async key(...keys) { for (const k of keys) { await page.keyboard.press(k); await wait(40) } },
      events: () => page.evaluate(() => window.lab.events), set: (p) => lab('set', p), second: (p) => lab('second', p), remove: () => lab('remove'),
      /** From now on its owner passes back what it reports, as an app would. */
      follow: (prop) => page.evaluate((prop) => { window.lab.onEvent = (v) => window.lab.set({ [prop]: v }) }, prop),
    }
    try {
      await page.goto(url, { waitUntil: 'load' }); for (let i = 0; i < 100 && !(await page.evaluate(() => window.lab?.ready)); i++) await wait(80)
      if (!(await page.evaluate(() => window.lab?.ready))) throw Object.assign(new Error(`the page never offered window.lab${thrown.length ? `: ${thrown[0].slice(0, 160)}` : ''}`), { over: true })
       await lab('start', props); await wait(100)
      if (what === checks[0][0]) { const shot = await (await page.$('#a')).screenshot(); writeFileSync(join(dir, `${name}.png`), shot); pictures.push([name, createHash('sha1').update(shot).digest('hex')]) }
      await run(t); if (thrown.length) throw new Error(`an error on the page: ${thrown[0].slice(0, 140)}`)
    } catch (e) { if (e.over) { console.log(`${name.padEnd(12)}  ✗ ${e.message}`); fails.over = true } else fails.push(`${what}: ${String(e.message ?? e).split('\n')[0].slice(0, 170)}`) }
    await close(); if (fails.over) break
  }
  if (fails.over) { bad++; continue }
  const same = pictures.find(([n]) => n === name)?.[1] === pictures[0]?.[1]
  console.log(`${name.padEnd(12)}${String(checks.length - fails.length).padStart(3)} of ${checks.length}${entry === pages[0] ? '   the original' : same ? '   looks the same' : `   LOOKS DIFFERENT: compare .port/${name}.png with .port/${pages[0].split('=')[0]}.png`}`)
  for (const f of fails) console.log(`            ✗ ${f}`)
  if (entry === pages[0] && fails.length) console.log('            The original fails these itself, so the check is wrong, or you have found a fault in it.')
  bad += fails.length
}
await b.browser.close(); process.exitCode = bad ? 1 : 0
