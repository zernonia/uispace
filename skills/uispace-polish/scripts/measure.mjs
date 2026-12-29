#!/usr/bin/env node
// Opens a running page in Chrome and measures what makes an interface feel unfinished.
//
//   node measure.mjs http://localhost:3000/settings [more URLs] [--out=.polish] [--dark] [--name=before]
//
// Needs playwright, playwright-core, puppeteer or puppeteer-core in the project (any one), and
// Chrome. It only looks, hovers, focuses, and opens what says it opens (aria-expanded,
// aria-haspopup, <summary>). It never submits a form or presses any other button.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const args = process.argv.slice(2)
const flag = (n, d) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? (args.includes(`--${n}`) ? true : d)
const urls = args.filter((a) => !a.startsWith('--'))
if (!urls.length) {
  console.error('Usage: node measure.mjs <url> [more urls] [--out=.polish] [--name=before] [--dark]')
  process.exit(1)
}
const out = resolve(String(flag('out', '.polish')))
const name = String(flag('name', 'before')).replace(/[^\w-]/g, '')
const dark = flag('dark', false) === true
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// ---------------------------------------------------------------- a browser, from the project

const CHROMES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].filter((p) => p && existsSync(p))

async function launch() {
  const require = createRequire(join(process.cwd(), 'package.json'))
  for (const lib of ['playwright', 'playwright-core', '@playwright/test', 'puppeteer', 'puppeteer-core']) {
    let mod
    try { mod = await import(pathToFileURL(require.resolve(lib)).href) } catch { continue }
    const isPw = lib.includes('playwright')
    const api = isPw ? (mod.chromium ?? mod.default?.chromium) : (mod.default?.launch ? mod.default : mod)
    // Its own browser first, then the Chrome on this computer.
    for (const executablePath of [...(lib.endsWith('-core') ? [] : [undefined]), ...CHROMES]) {
      try {
        return { isPw, browser: await api.launch({ headless: true, executablePath, args: process.getuid?.() === 0 ? ['--no-sandbox'] : [] }) }
      } catch { /* try the next one */ }
    }
  }
  console.error('No browser to measure with. Run `npm i -D playwright-core` (it uses your Chrome), or set CHROME_PATH.')
  process.exit(1)
}
const { isPw, browser } = await launch()

/** An error page would come out spotless: stop instead. */
async function go(page, url) {
  let r
  try { r = await page.goto(url, { waitUntil: 'load' }) } catch (e) { r = { error: e.message.split('\n')[0] } }
  if (!r || r.error || r.status() >= 400) {
    console.error(`${url} ${r?.error ? `did not open: ${r.error}` : `answered ${r?.status() ?? 'nothing'}`}. Nothing was measured.`)
    await browser.close()
    process.exit(1)
  }
}

/** One small surface over both libraries. */
async function open(url, { width, height, reduced = false }) {
  if (isPw) {
    const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: dark ? 'dark' : 'light', reducedMotion: reduced ? 'reduce' : 'no-preference' })
    const page = await ctx.newPage()
    await page.addInitScript(WATCH)
    await go(page, url)
    return { page, run: (fn, arg) => page.evaluate(fn, arg), shot: (path) => page.screenshot({ path }), close: () => ctx.close() }
  }
  const page = await browser.newPage()
  await page.setViewport({ width, height })
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }, { name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }])
  await page.evaluateOnNewDocument(WATCH)
  await go(page, url)
  return { page, run: (fn, arg) => page.evaluate(fn, arg), shot: (path) => page.screenshot({ path }), close: () => page.close() }
}

const WATCH = `(() => { window.__shift = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__shift.push({ value: e.value, at: Math.round(e.startTime), what: e.sources?.map((s) => s.node?.nodeType === 1 ? s.node.tagName.toLowerCase() + (s.node.className && typeof s.node.className === 'string' ? '.' + s.node.className.trim().split(/\\s+/)[0] : '') : null).filter(Boolean).slice(0, 2) }) }).observe({ type: 'layout-shift', buffered: true }) } catch {} })()`

// ---------------------------------------------------------------- in the page

/** Puts the helpers on window.__p. */
function helpers() {
  const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
  const rgba = (css) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = '#000'; ctx.fillStyle = css; ctx.fillRect(0, 0, 1, 1); const d = ctx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] }
  const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1)
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
  const visible = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) }
  const words = (e) => (e.innerText ?? e.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)
  const accName = (e) => e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') ?? '').split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' ').trim() || [...(e.labels ?? [])].map((l) => l.textContent.trim()).join(' ') || words(e) || e.querySelector?.('img[alt]:not([alt=""]), svg[aria-label]')?.getAttribute('alt') || e.querySelector?.('svg[aria-label]')?.getAttribute('aria-label') || e.querySelector?.('svg title')?.textContent || e.title || (e.matches('input[type=submit], input[type=button]') ? e.value : '') || ''
  /** Something a person can find: the tag, its first class, and what it says. */
  const label = (e) => {
    const cls = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''
    const said = (accName(e) || e.placeholder || '').slice(0, 32)
    return `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : cls}${said ? ` "${said}"` : ''}`
  }
  const KEYS = ['color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'boxShadow', 'outlineStyle', 'outlineColor', 'outlineWidth', 'transform', 'translate', 'scale', 'opacity', 'textDecorationLine', 'textDecorationColor', 'filter', 'backgroundImage', 'fill', 'stroke']
  const look = (e) => { const s = getComputedStyle(e); return KEYS.map((k) => s[k]).join('|') + ['::before', '::after'].map((p) => { const q = getComputedStyle(e, p); return q.content === 'none' ? '' : q.opacity + q.backgroundColor + q.transform + q.width }).join('|') }
  /** An element, what it holds and the boxes just round it: a focus ring is often on the wrapper. */
  const around = (e) => [e, ...[...e.querySelectorAll('*')].slice(0, 12), e.parentElement, e.parentElement?.parentElement].filter((x) => x && x !== document.body && x !== document.documentElement)
  const seconds = (v) => Math.max(0, ...v.split(',').map((t) => parseFloat(t) * (t.trim().endsWith('ms') ? 0.001 : 1)))
  const CONTROLS = 'a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=tab], [role=checkbox], [role=switch], [role=radio], [role=menuitem], [role=option], [role=slider], [role=combobox], [tabindex]:not([tabindex="-1"])'
  const controls = () => [...document.querySelectorAll(CONTROLS)].filter((e) => visible(e) && !e.disabled && e.getAttribute('aria-disabled') !== 'true')
  window.__p = { rgba, over, ratio, visible, words, accName, label, look, around, seconds, controls }
}

/** Everything that can be read without touching the page. */
function still() {
  const { rgba, over, ratio, visible, words, accName, label, seconds, controls } = window.__p
  const found = []
  const add = (kind, level, what, where, detail) => found.push({ kind, level, what, where, detail })

  // Text contrast, over flat colours only: a picture behind the words is for a person to judge.
  const backdrop = (e) => {
    let stack = []
    for (let q = e; q; q = q.parentElement) {
      const s = getComputedStyle(q)
      if (s.backgroundImage !== 'none' || s.backdropFilter !== 'none' && s.backdropFilter) return null
      const c = rgba(s.backgroundColor)
      if (c[3] > 0) stack.push(c)
      if (c[3] === 1) break
    }
    return stack.reverse().reduce((under, c) => over(c, under), rgba(getComputedStyle(document.documentElement).colorScheme.includes('dark') && matchMedia('(prefers-color-scheme: dark)').matches ? '#121212' : '#fff'))
  }
  const seenPairs = new Map()
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const texts = new Set()
  while (walk.nextNode()) if (walk.currentNode.data.trim()) texts.add(walk.currentNode.parentElement)
  for (const e of texts) {
    if (!visible(e) || e.closest('[disabled], [aria-disabled=true], [aria-hidden=true], script, style, noscript')) continue
    const s = getComputedStyle(e)
    const bg = backdrop(e)
    if (!bg) continue
    let alpha = 1
    for (let q = e; q; q = q.parentElement) alpha *= parseFloat(getComputedStyle(q).opacity)
    const ink = rgba(s.color)
    const r = ratio(over([ink[0], ink[1], ink[2], ink[3] * alpha], bg), bg)
    const size = parseFloat(s.fontSize)
    const need = size >= 24 || (size >= 18.66 && parseInt(s.fontWeight) >= 700) ? 3 : 4.5
    if (r < need) {
      const k = `${s.color}/${bg.map(Math.round)}/${alpha}`
      const had = seenPairs.get(k)
      if (had) had.n++
      else seenPairs.set(k, { r, need, e, n: 1 })
    }
  }
  for (const { r, need, e, n } of seenPairs.values()) add('contrast', r < 3 ? 'high' : 'medium', `Text at ${r.toFixed(1)}:1, needs ${need}:1`, label(e), n > 1 ? `${n} places use this pair` : '')

  // Names, size and shape of the controls.
  const all = controls()
  for (const e of all) {
    if (!accName(e).trim()) add('name', 'high', e.matches('input, select, textarea') ? `No label${e.placeholder ? ' (a placeholder goes away as you type)' : ''}` : 'No name for a screen reader', label(e), '')
    const r = e.getBoundingClientRect()
    const inline = getComputedStyle(e).display === 'inline'
    const box = e.matches('input[type=checkbox], input[type=radio]') && e.labels?.[0] ? e.labels[0].getBoundingClientRect() : r
    if (!inline && (box.width < 24 || box.height < 24)) add('target', 'medium', `Only ${Math.round(box.width)} by ${Math.round(box.height)}px to press`, label(e), 'at least 24, better 32 or more; 44 on a phone')
  }
  for (const e of document.querySelectorAll('[onclick], [class*=cursor-pointer], [class*=clickable]')) if (visible(e) && !e.closest('a[href], button, label, summary, [role], [tabindex]') && !e.querySelector('a[href], button, input')) add('keyboard', 'high', 'Can be clicked but not reached with the keyboard', label(e), 'use a button or a link')
  for (const e of document.querySelectorAll('img:not([alt])')) if (visible(e)) add('name', 'medium', 'Picture with no alt', `img "${(e.currentSrc || e.src).split('/').pop().slice(0, 32)}"`, 'alt="" if it only decorates')

  // Transitions as they are written.
  const spread = { radius: {}, 'font size': {}, border: {}, shadow: {}, 'control height': {}, duration: {}, easing: {} }
  const count = (k, v) => (spread[k][v] = (spread[k][v] ?? 0) + 1)
  const hex = (css) => { const c = rgba(css); return '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') + (c[3] < 1 ? ` at ${Math.round(c[3] * 100)}%` : '') }
  const LAYOUT = /^(width|height|top|left|right|bottom|margin|padding|max-height|max-width)/
  const once = new Set()
  const oncePer = (k, ...a) => { if (!once.has(k)) { once.add(k); add(...a) } }
  for (const e of document.body.querySelectorAll('*')) {
    if (!visible(e)) continue
    const s = getComputedStyle(e)
    const t = seconds(s.transitionDuration)
    if (t > 0) {
      const props = s.transitionProperty
      if (all.includes(e)) { count('duration', `${Math.round(t * 1000)}ms`); count('easing', s.transitionTimingFunction.split(/,(?![^(]*\))/)[0]) }
      const id = `${typeof e.className === 'string' ? e.className : ''}${props}`
      if (t > 0.45 && all.includes(e)) oncePer('slow' + id, 'motion', 'medium', `Takes ${Math.round(t * 1000)}ms to answer`, label(e), 'feedback on a control wants 100 to 250ms')
      if (/(^|,\s*)all(,|$)/.test(props)) oncePer('all', 'motion', 'low', '`transition: all` animates things nobody chose', label(e), 'name the properties')
      // A marker lifted out of the flow moves nothing round it.
      const lifted = /absolute|fixed/.test(s.position) && !e.childElementCount
      const bad = lifted ? undefined : props.split(',').map((p) => p.trim()).find((p) => LAYOUT.test(p))
      if (bad) oncePer('lay' + bad + id, 'motion', 'medium', `Animates \`${bad}\`, which lays the page out on every frame`, label(e), 'use transform, or grid-template-rows for a height')
    }
    if (s.animationIterationCount.includes('infinite') && s.animationName !== 'none' && !e.closest('[aria-busy=true], [role=progressbar], [role=status]')) oncePer('inf' + s.animationName, 'motion', 'low', `Never stops moving (\`${s.animationName}\`)`, label(e), 'let it rest, unless it says something is loading')
    const isBox = parseFloat(s.borderTopWidth) > 0 || rgba(s.backgroundColor)[3] > 0 || s.boxShadow !== 'none'
    if (isBox && s.borderTopLeftRadius !== '0px') count('radius', parseFloat(s.borderTopLeftRadius) >= 100 || s.borderTopLeftRadius.endsWith('%') ? 'round' : s.borderTopLeftRadius)
    if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && rgba(s.borderTopColor)[3] > 0) count('border', hex(s.borderTopColor))
    if (s.boxShadow !== 'none') count('shadow', s.boxShadow)
    if (texts.has(e)) count('font size', s.fontSize)
    if (e.matches('button, input:not([type=checkbox], [type=radio], [type=range]), select, [role=button]')) count('control height', `${Math.round(e.getBoundingClientRect().height)}px`)
  }
  const LIMIT = { radius: 4, 'font size': 7, border: 4, shadow: 4, 'control height': 4, duration: 3, easing: 3 }
  for (const [k, v] of Object.entries(spread)) {
    const n = Object.keys(v).length
    if (n > LIMIT[k]) add('consistency', n > LIMIT[k] * 2 ? 'medium' : 'low', `${n} different ${k === 'easing' ? 'easings' : k === 'radius' ? 'radii' : k + 's'}`, 'whole page', Object.entries(v).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([a, c]) => `${a.length > 46 ? a.slice(0, 44) + '…' : a} ×${c}`).join(', '))
  }
  if (!document.documentElement.lang) add('name', 'low', 'The page doesn’t say its language', 'html', '<html lang="…">')
  return { found, spread, controls: all.length }
}

/** Focus each control as the keyboard would, one of each kind, and see whether anything shows it. */
async function focusAll() {
  const { look, around, label, controls } = window.__p
  const rest = (ms) => new Promise((r) => setTimeout(r, ms))
  const miss = []
  const kinds = new Map()
  for (const e of controls()) {
    const k = `${e.tagName}|${typeof e.className === 'string' ? e.className : ''}|${e.type ?? ''}`
    const had = kinds.get(k)
    if (had) { had.n++; continue }
    kinds.set(k, { e, n: 1 })
  }
  for (const { e, n } of [...kinds.values()].slice(0, 80)) {
    document.activeElement?.blur?.()
    await rest(20)
    const els = around(e)
    const was = els.map(look)
    e.focus({ preventScroll: true, focusVisible: true })
    if (document.activeElement !== e) continue
    await rest(260)
    // The browser's own ring counts as a state, only not a designed one.
    const s = getComputedStyle(e)
    const own = s.outlineStyle === 'auto'
    if (own) miss.push({ level: 'low', where: label(e), what: 'Only the browser’s own focus ring', detail: n > 1 ? `${n} like it` : '' })
    else if (els.every((x, i) => !x.isConnected || look(x) === was[i])) miss.push({ level: 'high', where: label(e), what: 'Nothing shows that it has the focus', detail: n > 1 ? `${n} like it` : '' })
  }
  document.activeElement?.blur?.()
  return miss
}

/** What to hover: one of each kind of control, with where it is. */
function hoverList() {
  const { controls, label } = window.__p
  const kinds = new Map()
  for (const e of controls()) {
    if (e.matches('input:not([type=submit], [type=button]), textarea, select')) continue
    const k = `${e.tagName}|${typeof e.className === 'string' ? e.className : ''}`
    if (!kinds.has(k)) kinds.set(k, { e, n: 0 })
    kinds.get(k).n++
  }
  window.__h = [...kinds.values()].slice(0, 40)
  return window.__h.map(({ e, n }, i) => ({ i, n, where: label(e) }))
}
function hoverStart(i) {
  const { look, around } = window.__p
  const e = window.__h[i].e
  e.scrollIntoView({ block: 'center', behavior: 'instant' })
  const r = e.getBoundingClientRect()
  window.__w = around(e).map((x) => [x, look(x), x.getBoundingClientRect().height])
  const at = [r.left + r.width / 2, r.top + r.height / 2]
  const top = document.elementFromPoint(...at)
  return top && (e.contains(top) || top.contains(e)) ? at : null
}
function hoverEnd(i) {
  const { look, seconds } = window.__p
  const e = window.__h[i].e
  const changed = window.__w.filter(([x, was]) => look(x) !== was)
  const grew = window.__w.some(([x, , h]) => Math.abs(x.getBoundingClientRect().height - h) > 0.5)
  const eased = changed.some(([x]) => seconds(getComputedStyle(x).transitionDuration) > 0 || getComputedStyle(x).animationName !== 'none')
  return { changed: changed.length > 0, eased, grew, current: e.matches('[aria-current], [aria-selected=true], [aria-pressed=true]') }
}

/** What says it opens something. */
function openList() {
  const { controls, label } = window.__p
  window.__o = controls().filter((e) => (e.matches('summary, [aria-haspopup]:not([aria-haspopup=false]), [aria-expanded=false]')) && !e.closest('a[href]') && !(e.type === 'submit' && e.form && !e.hasAttribute('aria-haspopup') && !e.hasAttribute('aria-expanded'))).slice(0, 12)
  return window.__o.map((e, i) => ({ i, where: label(e), summary: e.matches('summary') }))
}
function openStart(i) {
  const e = window.__o[i]
  if (!e.isConnected) return null
  e.scrollIntoView({ block: 'center', behavior: 'instant' })
  window.__seen = new Set([...document.querySelectorAll('*')].filter(window.__p.visible))
  const r = e.getBoundingClientRect()
  return [r.left + r.width / 2, r.top + r.height / 2]
}
/** Just after the press: what appeared, and does it move in? */
function openMid() {
  const fresh = [...document.querySelectorAll('body *')].filter((x) => !window.__seen.has(x) && x.getClientRects().length)
  const top = fresh.filter((x) => !fresh.includes(x.parentElement))
  window.__fresh = top
  const moving = document.getAnimations().some((a) => a.playState === 'running' && a.effect?.target && (top.some((t) => t.contains(a.effect.target) || a.effect.target.contains(t))))
  return { n: top.length, moving, what: top[0] ? window.__p.label(top[0]) : '' }
}
function openEnd(i) {
  const e = window.__o[i]
  const gone = window.__fresh.every((x) => !x.isConnected || !window.__p.visible(x))
  return { gone, focus: document.activeElement === e, on: document.activeElement === document.body ? 'the top of the page' : window.__p.label(document.activeElement) }
}

// ---------------------------------------------------------------- the run

const KINDS = { keyboard: 'Keyboard and focus', contrast: 'Contrast', name: 'Names and labels', stability: 'Stability', motion: 'Motion', states: 'States', target: 'Target size', phone: 'Phone', consistency: 'Consistency' }
const WEIGHT = { high: 0, medium: 1, low: 2 }
mkdirSync(out, { recursive: true })
const pages = []

for (const url of urls) {
  const found = []
  const slug = new URL(url).pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'
  const { page, run, shot, close } = await open(url, { width: 1280, height: 900 })
  await wait(900)
  await run(helpers)
  await shot(join(out, `${slug}-${name}.png`))

  const shifts = await run(() => window.__shift)
  const cls = shifts.reduce((n, s) => n + s.value, 0)
  if (cls > 0.02) found.push({ kind: 'stability', level: cls > 0.1 ? 'high' : 'medium', what: `The page jumps while it loads (layout shift ${cls.toFixed(2)})`, where: [...new Set(shifts.flatMap((s) => s.what ?? []))].slice(0, 3).join(', ') || 'page', detail: 'keep the space free before the content comes' })

  const base = await run(still)
  found.push(...base.found)

  await page.keyboard.press('Tab')
  for (const m of await run(focusAll)) found.push({ kind: 'keyboard', ...m })

  for (const h of await run(hoverList)) {
    await page.mouse.move(1, 1)
    await wait(180)
    const at = await run(hoverStart, h.i)
    if (!at) continue
    await wait(60)
    await page.mouse.move(at[0], at[1])
    await wait(320)
    const r = await run(hoverEnd, h.i)
    const like = h.n > 1 ? `${h.n} like it` : ''
    if (!r.changed && !r.current) found.push({ kind: 'states', level: 'medium', what: 'Nothing changes under the pointer', where: h.where, detail: like })
    else if (r.changed && !r.eased) found.push({ kind: 'motion', level: 'low', what: 'Its hover state snaps on', where: h.where, detail: like || 'ease it over 120 to 180ms' })
    if (r.grew) found.push({ kind: 'stability', level: 'medium', what: 'Changes size when hovered, so what is round it moves', where: h.where, detail: 'reserve the border, or use an outline or a shadow' })
  }

  await page.mouse.move(1, 1)
  for (const o of await run(openList)) {
    const at = await run(openStart, o.i)
    if (!at) continue
    await wait(60)
    await page.mouse.click(at[0], at[1])
    await wait(45)
    const mid = await run(openMid)
    if (!mid.n) { await page.keyboard.press('Escape'); await wait(200); continue }
    if (!mid.moving) found.push({ kind: 'motion', level: 'medium', what: 'Opens with no animation', where: o.where, detail: mid.what })
    await wait(400)
    if (o.summary) { await page.mouse.click(at[0], at[1]); await wait(400); continue }
    await page.keyboard.press('Escape')
    await wait(500)
    const end = await run(openEnd, o.i)
    if (!end.gone) {
      const isPanel = await run((i) => !window.__o[i].matches('[aria-haspopup]'), o.i)
      if (!isPanel) found.push({ kind: 'keyboard', level: 'high', what: 'Escape doesn’t close it', where: o.where, detail: mid.what })
      await page.mouse.click(at[0], at[1])
      await wait(300)
    } else if (!end.focus) found.push({ kind: 'keyboard', level: 'high', what: `After closing, the focus is on ${end.on}`, where: o.where, detail: 'give it back to what opened it' })
  }
  await close()

  // With reduced motion asked for, nothing should travel.
  const calm = await open(url, { width: 1280, height: 900, reduced: true })
  await wait(300)
  await calm.run(helpers)
  const moving = await calm.run(() => {
    const { visible, seconds, label } = window.__p
    const r = []
    for (const e of document.body.querySelectorAll('*')) {
      if (!visible(e)) continue
      const s = getComputedStyle(e)
      if (s.animationName !== 'none' && seconds(s.animationDuration) > 0.05 && !e.closest('[role=progressbar], [aria-busy=true]')) r.push(`${label(e)} (${s.animationName})`)
      else if (/transform|translate|scale|rotate|all/.test(s.transitionProperty) && seconds(s.transitionDuration) > 0.05) r.push(label(e))
    }
    return [...new Set(r)]
  })
  if (moving.length) found.push({ kind: 'motion', level: 'high', what: 'Still moves for people who asked for less motion', where: moving.slice(0, 3).join(', '), detail: moving.length > 3 ? `and ${moving.length - 3} more; respect prefers-reduced-motion` : 'respect prefers-reduced-motion' })
  await calm.close()

  const phone = await open(url, { width: 390, height: 844 })
  await wait(500)
  await phone.run(helpers)
  const wide = await phone.run(() => {
    const w = document.documentElement.clientWidth
    if (document.documentElement.scrollWidth <= w + 1) return null
    const e = [...document.body.querySelectorAll('*')].filter((x) => x.getBoundingClientRect().right > w + 1 && window.__p.visible(x))
    return { by: document.documentElement.scrollWidth - w, what: e.length ? window.__p.label(e.at(-1)) : 'page' }
  })
  if (wide) found.push({ kind: 'phone', level: 'high', what: `Scrolls sideways at 390px, by ${wide.by}px`, where: wide.what, detail: '' })
  const tiny = await phone.run(() => [...document.querySelectorAll('input:not([type=checkbox], [type=radio], [type=range], [type=hidden]), textarea, select')].filter((e) => window.__p.visible(e) && parseFloat(getComputedStyle(e).fontSize) < 16).map(window.__p.label))
  if (tiny.length) found.push({ kind: 'phone', level: 'low', what: 'iPhones zoom in when these fields are tapped', where: tiny.slice(0, 3).join(', '), detail: 'text of 16px or more on a phone' })
  await phone.shot(join(out, `${slug}-${name}-phone.png`))
  await phone.close()

  // Six rows with the same button are one finding.
  const merged = new Map()
  for (const f of found) {
    const k = `${f.kind}|${f.what.replace(/\d+/g, '#')}|${f.where.replace(/ ".*"$/, '')}`
    const had = merged.get(k)
    if (had && f.kind !== 'name' && f.kind !== 'contrast' && !/^(input|textarea|select)/.test(f.where)) { had.more = (had.more ?? 1) + 1; continue }
    if (had && f.what === 'Picture with no alt') { had.more = (had.more ?? 1) + 1; continue }
    merged.set(had ? `${k}${merged.size}` : k, f)
  }
  found.splice(0, found.length, ...merged.values())
  for (const f of found) if (f.more) { if (!/like it/.test(f.detail)) f.detail = [`${f.more} like it`, f.detail].filter(Boolean).join('; '); delete f.more }
  found.sort((a, b) => WEIGHT[a.level] - WEIGHT[b.level])
  pages.push({ url, slug, found, spread: base.spread, controls: base.controls })
}
await browser.close()

// ---------------------------------------------------------------- the report

const tally = (f) => ['high', 'medium', 'low'].map((l) => `${f.filter((x) => x.level === l).length} ${l}`).join(', ')
const md = [`# Measured: ${name}${dark ? ' (dark)' : ''}`, '']
for (const p of pages) {
  md.push(`## ${p.url}`, '', `${p.found.length} findings: ${tally(p.found)}. ${p.controls} controls on the page.`, '')
  for (const [k, title] of Object.entries(KINDS)) {
    const f = p.found.filter((x) => x.kind === k)
    if (!f.length) continue
    md.push(`### ${title}`, '')
    for (const x of f) md.push(`- **${x.level}** ${x.what}: \`${x.where.replace(/`/g, "'")}\`${x.detail ? ` (${x.detail})` : ''}`)
    md.push('')
  }
}
writeFileSync(join(out, `${name}.md`), md.join('\n'))
writeFileSync(join(out, `${name}.json`), JSON.stringify(pages, null, 1))
console.log(md.join('\n'))
console.log(`Saved in ${out}: ${name}.md, ${name}.json and pictures.`)
