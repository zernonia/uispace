#!/usr/bin/env node
// Did a change to the CSS move anything else? Compares every element's computed style, not pixels, so it can say which
// element and which property.
//   node same.mjs save before http://localhost:3000/a http://localhost:3000/b
//   ...change the CSS...
//   node same.mjs check before
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { calm, launch } from './why.mjs'
const [verb, name, ...urls] = process.argv.slice(2), dir = '.css-same'; mkdirSync(dir, { recursive: true }); const file = `${dir}/${name}.json`
if (!/^(save|check)$/.test(verb ?? '') || !name) { console.error('Usage: node same.mjs save <name> <address> [...]   then   node same.mjs check <name>'); process.exit(1) }
const VIEWS = [['desktop', 1200, 800, 'light'], ['desktop, dark', 1200, 800, 'dark'], ['phone', 390, 844, 'light']]

/** In the page: every element with its path, and all its computed style, ::before and ::after too. */
function take() {
  const skip = /^(perspective-origin|transform-origin|inline-size|block-size|-webkit-|animation|transition|will-change)/, out = []
  document.getAnimations().forEach((a) => { try { a.finish() } catch { a.cancel() } })
  const words = (cs) => { const o = {}; for (const p of cs) if (!skip.test(p)) o[p] = cs.getPropertyValue(p); return o }
  for (const e of document.querySelectorAll('body, body *:not(script,style,template,svg *)')) {
    let path = '', n = e; for (; n && n !== document.body; n = n.parentElement) path = `>${n.tagName.toLowerCase()}:${[...n.parentElement.children].indexOf(n)}${path}`
    const r = e.getBoundingClientRect(), pseudo = {}; for (const p of ['::before', '::after']) { const s = getComputedStyle(e, p); if (s.content !== 'none' && s.content !== 'normal') pseudo[p] = words(s) }
    out.push({ path, say: `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''}${e.children.length ? '' : ` “${e.textContent.trim().slice(0, 24)}”`}`, style: words(getComputedStyle(e)), pseudo, box: [r.x, r.y, r.width, r.height].map(Math.round) })
  }
  return out
}
const { browser, isPw } = await launch(), saved = verb === 'check' ? JSON.parse(readFileSync(file, 'utf8')) : null, now = {}
for (const url of saved ? Object.keys(saved) : urls) for (const [view, width, height, scheme] of VIEWS) {
  const page = isPw ? await (await browser.newContext({ viewport: { width, height }, colorScheme: scheme })).newPage() : await browser.newPage()
  if (!isPw) { await page.setViewport({ width, height }); await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]) }
  const still = await calm(isPw ? await page.context().newCDPSession(page) : await page.createCDPSession())
  const r = await page.goto(url, { waitUntil: 'load' }); if (r.status() >= 400) { console.error(`${url} answered ${r.status()}`); process.exit(1) }
  await still(); await new Promise((r) => setTimeout(r, 400)); (now[url] ??= {})[view] = await page.evaluate(take); await page.close()
}
await browser.close()
if (!saved) { writeFileSync(file, JSON.stringify(now)); console.log(`Kept ${Object.values(now).flatMap((v) => Object.values(v)).reduce((n, l) => n + l.length, 0)} elements in ${file}.`); process.exit(0) }
let all = 0; const moved = new Map()
for (const [url, views] of Object.entries(saved)) for (const [view, was] of Object.entries(views)) {
  const is = new Map(now[url][view].map((e) => [e.path, e]))
  for (const e of was) { all++; const n = is.get(e.path); if (!n) { moved.set(`gone|${e.say}`, { who: new Set([e.path]), what: 'is no longer on the page', view }); continue }
    const diff = Object.keys(e.style).filter((k) => e.style[k] !== n.style[k] && !/^(width|height)$/.test(k)).map((k) => `${k}: ${e.style[k]} → ${n.style[k]}`), pseudo = Object.keys(e.pseudo).flatMap((p) => Object.keys(e.pseudo[p]).filter((k) => n.pseudo[p]?.[k] !== e.pseudo[p][k]).map((k) => `${p} ${k}`))
    const size = e.box[2] !== n.box[2] || e.box[3] !== n.box[3] ? [`size ${e.box[2]}×${e.box[3]} → ${n.box[2]}×${n.box[3]}`] : []
    // Logical twins say the same thing twice.
    const list = [...diff.filter((d) => !/^(padding|margin|border|inset|overscroll|scroll-\w+)-(block|inline)|^border-(start|end)-/.test(d)), ...pseudo, ...(diff.length + pseudo.length ? [] : size)]
    if (!list.length) continue; const key = `${e.say}|${list.join('; ')}`, m = moved.get(key) ?? { who: new Set(), views: new Set(), say: e.say, list, only: !diff.length && !pseudo.length }; m.who.add(url + e.path); m.views.add(view); moved.set(key, m) }
}
const own = [...moved.values()].filter((m) => !m.only), pushed = [...moved.values()].filter((m) => m.only)
console.log(`${all} elements compared.\n`)
if (!own.length) console.log('No style changed.'); else { console.log(`Styles changed on ${new Set(own.flatMap((m) => [...m.who])).size} elements:`); for (const m of own.slice(0, 30)) console.log(`  ${m.say}${m.who.size > 1 ? ` (${m.who.size} of them)` : ''}\n    ${m.list.slice(0, 6).join('\n    ')}${m.list.length > 6 ? `\n    and ${m.list.length - 6} more` : ''}`); if (own.length > 30) console.log(`  and ${own.length - 30} more kinds of change`) }
if (pushed.length) console.log(`\n${new Set(pushed.flatMap((m) => [...m.who])).size} more only changed size, because of what is in them.`)
process.exitCode = own.length ? 1 : 0
