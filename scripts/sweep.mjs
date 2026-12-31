// Presses its way through every component with a real mouse and reports what a still picture or a
// state test can't see. Needs the built playground (and site, for templates): `pnpm build:playground`.
//
//   pnpm sweep                                 components, all six frameworks
//   pnpm sweep --set=examples,blocks           the extra demos and the blocks
//   pnpm sweep --set=templates --width=390     the templates, on a phone
//   pnpm sweep --only=tabs,kanban --fw=web     some of them
//
// ERROR   something threw or was logged as an error
// EVENT   an event reached the page without its data
// JUMP    the layout grew or shrank for a moment and came back (two panels stacked, say)
// BLOCKED a control in view that a pointer can't reach
// DEAD    a control that changes nothing when pressed (read these: the selected tab is one too)
// WIDE    the page scrolls sideways
// FONT    text in the browser's own font
// RAW     a button, field or list with the browser's own look: nothing styles it
//
// --still only looks, without pressing (FONT, RAW, WIDE, BLOCKED and ERROR): a few minutes for everything.
import { existsSync, readdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import puppeteer from 'puppeteer-core'
import { buildCatalog } from '../apps/site/catalog.mjs'

const ROOT = new URL('..', import.meta.url).pathname
const arg = (name, or) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? or
const SETS = arg('set', 'components').split(',')
const FWS = arg('fw', 'react,vue,svelte,solid,angular,web').split(',')
const ONLY = arg('only')?.split(',')
const WIDTH = Number(arg('width', 900))
const STILL = process.argv.includes('--still')
const JOBS = Number(arg('jobs', 3))

const catalog = await buildCatalog()
const kinds = (...k) => catalog.filter((c) => k.includes(c.kind) && !c.pro).map((c) => c.slug)
const examples = () => ['animated', 'components'].flatMap((d) => readdirSync(join(ROOT, `apps/playground/src/${d}/react`)).filter((f) => f.includes('--')).map((f) => f.replace(/\.tsx$/, '')))
const sets = {
  components: () => kinds('ui', 'chart', 'animated', 'primitive'),
  examples,
  blocks: () => kinds('block'),
  maps: () => kinds('map'),
  templates: () => kinds('template'),
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg' }
const serve = async (dist) => {
  const server = createServer(async (req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')
    let file = join(dist, path.endsWith('/') ? `${path}index.html` : path)
    if (!existsSync(file)) file = join(dist, 'index.html')
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    res.end(await readFile(file))
  })
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }
}

const playground = await serve(join(ROOT, 'apps/playground/dist'))
const site = SETS.includes('templates') ? await serve(join(ROOT, 'apps/site/dist')) : null
const queue = SETS.flatMap((set) => sets[set]().filter((id) => !ONLY || ONLY.includes(id.split('--')[0])).flatMap((id) => FWS.map((fw) => ({ set, id, fw }))))
const total = queue.length
const found = new Map()
const report = (kind, { id, fw }, text) => {
  const key = `${kind.padEnd(8)}${id}  ${text}`
  if (!found.has(key)) found.set(key, [])
  if (!found.get(key).includes(fw)) found.get(key).push(fw)
}

/** In the page: what is in view, what a pointer can press, and what is wrong before pressing anything. */
const survey = () => {
  const frame = document.querySelector('.frame')
  const box = (e) => e.getBoundingClientRect()
  const name = (e) => `${e.dataset.slot ?? e.dataset.part ?? e.tagName.toLowerCase()} “${(e.getAttribute('aria-label') ?? e.textContent).trim().replace(/\s+/g, ' ').slice(0, 24)}”`
  // Inside the window and inside everything around it that clips or scrolls.
  const inView = (e, x, y) => {
    if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight - 8) return false
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      const c = getComputedStyle(p)
      if (c.display === 'contents' || (c.overflowX === 'visible' && c.overflowY === 'visible' && c.clipPath === 'none')) continue
      const r = box(p)
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false
    }
    return true
  }
  const shown = (e) => {
    const r = box(e)
    return r.width > 3 && r.height > 3 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest('[inert],[aria-hidden=true]')
  }
  const fonts = new Set()
  for (const e of frame.querySelectorAll('*')) {
    const typed = e.tagName === 'INPUT' && !/checkbox|radio|range|color|file|hidden/.test(e.type)
    if (!typed && ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue
    // (pdf.js lays see-through text over the page's picture, to select.)
    if (shown(e) && !e.closest('[data-slot=pdf-viewer-text]') && /^(Arial|system-ui|sans-serif|"?Times)/i.test(getComputedStyle(e).fontFamily)) fonts.add(e.dataset.slot ?? e.tagName.toLowerCase())
  }
  const raw = new Set()
  for (const e of frame.querySelectorAll('button, input, select, textarea, fieldset, ul, ol, dialog')) {
    if (!shown(e)) continue
    const c = getComputedStyle(e)
    if (/^(outset|inset|groove)$/.test(c.borderTopStyle) && parseFloat(c.borderTopWidth) > 0) raw.add(name(e))
    // A list still wearing its bullets, outside text that means to have them.
    if (/^(UL|OL)$/.test(e.tagName) && c.listStyleType !== 'none' && parseFloat(c.paddingLeft) >= 40 && !e.closest('[data-slot=prose]')) raw.add(`${e.tagName.toLowerCase()}${e.dataset.slot ? ` ${e.dataset.slot}` : ''} with the browser's bullets or indent`)
  }
  const blocked = []
  const press = []
  const count = {}
  for (const e of frame.querySelectorAll('button, a[href], [role=button], [role=tab], [role=option], [role=switch], [role=radio], [role=checkbox], [role=menuitem], [role=treeitem], [aria-roledescription=slide]')) {
    // Turned away on purpose (the far side of a globe): nothing to reach.
    if (getComputedStyle(e).pointerEvents === 'none') continue
    // Still falling (falling tags): wherever it is now, it won't be there when it is pressed.
    if (e.closest('[data-live]:not([data-still])')) continue
    if (!shown(e) || e.disabled || e.getAttribute('aria-disabled') === 'true' || e.dataset.disabled !== undefined) continue
    const r = box(e)
    const points = [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5], [0.5, 0.2], [0.5, 0.8]].map(([u, v]) => [r.left + r.width * u, r.top + r.height * v]).filter(([x, y]) => inView(e, x, y))
    if (!points.length) continue
    const hit = points.find(([x, y]) => {
      const h = document.elementFromPoint(x, y)
      return h && (e.contains(h) || h.closest('label')?.contains(e))
    })
    if (!hit) {
      // Mostly scrolled out: what shows is an edge, which a part of its own may cover (a grid's pin).
      if (!inView(e, r.left + r.width / 2, r.top + r.height / 2)) continue
      const over = document.elementFromPoint(...points[0])
      // Behind an open modal, or behind its own neighbour in a stack: as meant.
      const stacked = e.dataset.slot && over?.closest(`[data-slot="${e.dataset.slot}"]`)
      // Scrolled under a column or a header that stays put.
      let fixed = over
      while (fixed && !fixed.contains(e) && getComputedStyle(fixed).position !== 'sticky') fixed = fixed.parentElement
      if (fixed && !fixed.contains(e)) continue
      if (!stacked && !over?.closest('[data-slot*=backdrop],[data-slot*=overlay]')) blocked.push(`${name(e)} under ${over?.dataset?.slot ?? over?.tagName?.toLowerCase()}`)
      continue
    }
    const slot = e.dataset.slot ?? e.dataset.part ?? e.textContent.trim().slice(0, 12)
    if ((count[slot] = (count[slot] ?? 0) + 1) > 2 || press.length >= 8 || (e.tagName === 'A' && !e.dataset.slot)) continue
    const chosen = e.matches('[aria-selected=true],[aria-checked=true][role=radio],[aria-current],[data-active],[aria-pressed=true]')
    ;(window.__press ??= []).push(e)
    press.push({ name: name(e), chosen })
  }
  return { ours: !frame.closest('.card:not([data-uispace])'), fonts: [...fonts], raw: [...raw].slice(0, 3), blocked: blocked.slice(0, 4), press, wide: document.documentElement.scrollWidth - innerWidth }
}

/** In the page: watch the layout and anything that changes while the mouse is pressed. */
const watch = () => {
  const frame = document.querySelector('.frame')
  const w = (window.__sweep = { heights: [], changes: 0 })
  const height = () => [...frame.children].reduce((n, e) => n + ((getComputedStyle(e).display === 'contents' ? e.firstElementChild : e)?.getBoundingClientRect().height ?? 0), 0)
  w.seen = new MutationObserver((l) => { w.changes += l.filter((m) => !/^(data-focus|data-hover|data-press)/.test(m.attributeName ?? '')).length })
  w.seen.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true })
  const start = performance.now()
  const tick = () => {
    w.heights.push(Math.round(height()))
    if (performance.now() - start < 620) requestAnimationFrame(tick)
  }
  tick()
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const visit = async (browser, job) => {
  const { set, id, fw } = job
  const page = await browser.newPage()
  page.on('pageerror', (e) => report('ERROR', job, e.message.slice(0, 160)))
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) report('ERROR', job, m.text().slice(0, 160)) })
  await page.evaluateOnNewDocument(() => addEventListener('us-log', (e) => { (window.__logs ??= []).push(String(e.detail)) }))
  try {
    await page.setViewport({ width: WIDTH, height: 800, hasTouch: false })
    await page.goto(set === 'templates' ? `${site.url}/preview/${id}/?fw=${fw}` : `${playground.url}/components.html?fw=${fw}&theme=light&c=${id}`, { waitUntil: 'load', timeout: 20000 })
    await page.waitForSelector(set === 'templates' ? '.frame > *' : 'body[data-ready]', { timeout: 15000 })
    await wait(800)
    const s = await page.evaluate(survey)
    // UI SDK's own examples lean on the site's resets, which the playground hasn't.
    if (s.ours) {
      for (const f of s.fonts) report('FONT', job, f)
      for (const b of s.raw) report('RAW', job, b)
    }
    for (const b of s.blocked) report('BLOCKED', job, b)
    if (s.wide > 1) report('WIDE', job, `by ${s.wide}px at ${WIDTH}px`)
    for (const [i, { name, chosen }] of (STILL ? [] : s.press).entries()) {
      // Where it is now: the press before may have moved it, covered it or taken it away.
      const at = await page.evaluate((i) => {
        const e = window.__press[i]
        const r = e.getBoundingClientRect()
        const [x, y] = [r.left + r.width / 2, r.top + r.height / 2]
        const h = document.elementFromPoint(x, y)
        return e.isConnected && r.width > 3 && h && (e.contains(h) || h.closest('label')?.contains(e)) ? [x, y] : null
      }, i)
      if (!at) continue
      await page.mouse.move(...at)
      await wait(60)
      await page.evaluate(watch)
      await page.mouse.down()
      await page.mouse.up()
      await wait(680)
      const w = await page.evaluate(() => { const w = window.__sweep; w?.seen.disconnect(); return w && { heights: w.heights, changes: w.changes, logs: window.__logs ?? [] } })
      if (!w) break // it went to another page
      const [a, z] = [w.heights[0], w.heights.at(-1)]
      const up = Math.max(...w.heights) - Math.max(a, z)
      const down = Math.min(a, z) - Math.min(...w.heights)
      if (w.heights.length > 4 && (up > 14 || down > 14)) report('JUMP', job, `${name}: ${a} to ${z}px, ${up > down ? `${up} over` : `${down} under`} on the way`)
      if (!w.changes && !chosen) report('DEAD', job, name)
      for (const l of w.logs) if (/undefined|\[object |NaN/.test(l)) report('EVENT', job, l.slice(0, 80))
      await page.keyboard.press('Escape')
      await wait(100)
    }
    if (WIDTH < 500) { const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 1 && s.wide <= 1) report('WIDE', job, `by ${wide}px once used`) }
  } catch (e) {
    report('ERROR', job, `sweep: ${String(e.message ?? e).slice(0, 120)}`)
  }
  await page.close().catch(() => {})
}

let done = 0
await Promise.all(Array.from({ length: JOBS }, async () => {
  let browser
  while (queue.length) {
    // A new browser now and then keeps memory in hand.
    if (!browser || done % 120 < JOBS) { await browser?.close(); browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', protocolTimeout: 30000, args: ['--no-sandbox', '--enable-unsafe-swiftshader'] }) }
    const job = queue.shift() // another browser may have taken the last one meanwhile
    if (job) await visit(browser, job)
    if (++done % 100 === 0) console.error(`${done}/${total}`)
  }
  await browser?.close()
}))
playground.close()
site?.close()
const lines = [...found].sort(([a], [b]) => a.localeCompare(b))
for (const [key, fws] of lines) console.log(`${key}${FWS.length > 1 ? `  [${fws.length === FWS.length ? 'all' : fws.join(', ')}]` : ''}`)
console.log(`${total} visits, ${lines.length} to look at`)
process.exitCode = lines.some(([k]) => /^(ERROR|EVENT|JUMP|WIDE|BLOCKED|FONT|RAW)/.test(k)) ? 1 : 0
