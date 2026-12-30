#!/usr/bin/env node
// Says why an element looks the way it does: which rule wins a property, which ones lose, and why.
//
//   node why.mjs <address> <selector> [property ...] [--nth=1] [--hover] [--width=1200] [--dark] [--json]
//   node why.mjs http://localhost:3000 ".card button" padding color
//
// Needs playwright, playwright-core, puppeteer or puppeteer-core in the project (any one), and Chrome.
// It only reads. It presses nothing.
import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const args = process.argv.slice(2)
const flag = (n, d) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? (args.includes(`--${n}`) ? true : d)
const [url, selector, ...asked] = args.filter((a) => !a.startsWith('--'))
const main = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (main && (!url || !selector)) { console.error('Usage: node why.mjs <address> <selector> [property ...]'); process.exit(1) }

const CHROMES = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'].filter((p) => p && existsSync(p))
export async function launch() {
  const require = createRequire(join(process.cwd(), 'package.json'))
  for (const lib of ['playwright', 'playwright-core', '@playwright/test', 'puppeteer', 'puppeteer-core']) {
    let mod
    try { mod = await import(pathToFileURL(require.resolve(lib)).href) } catch { continue }
    const isPw = lib.includes('playwright'), api = isPw ? (mod.chromium ?? mod.default?.chromium) : (mod.default?.launch ? mod.default : mod)
    for (const executablePath of [...(lib.endsWith('-core') ? [] : [undefined]), ...CHROMES]) {
      try { return { isPw, browser: await api.launch({ headless: true, executablePath, args: process.getuid?.() === 0 ? ['--no-sandbox'] : [] }) } } catch { /* the next one */ }
    }
  }
  console.error('No browser to ask. Run `npm i -D playwright-core` (it uses your Chrome), or set CHROME_PATH.')
  process.exit(1)
}

/** Waits until a page has stopped asking for things. `load` isn't enough: a development server can start an app seconds later.
 * Call it before going anywhere. A request older than four seconds is a stream or a poll, and isn't waited for. */
export async function calm(cdp) {
  const busy = new Map(); let last = Date.now(); await cdp.send('Network.enable')
  cdp.on('Network.requestWillBeSent', (e) => { if (e.type !== 'EventSource') busy.set(e.requestId, Date.now()); last = Date.now() })
  for (const k of ['Network.loadingFinished', 'Network.loadingFailed']) cdp.on(k, (e) => { busy.delete(e.requestId); last = Date.now() })
  return async (quiet = 900, most = 15000) => { const t = Date.now(); await new Promise((r) => setTimeout(r, 300)); while (Date.now() - t < most && ([...busy.values()].some((at) => Date.now() - at < 4000) || Date.now() - last < quiet)) await new Promise((r) => setTimeout(r, 60)) }
}

/** Everything the browser knows about one element, sorted into who wins and why. */
export async function explain(cdp, nodeId, wanted, sheets) {
  const [m, { rootLayer }, { computedStyle }] = await Promise.all([
    cdp.send('CSS.getMatchedStylesForNode', { nodeId }), cdp.send('CSS.getLayersForNode', { nodeId }), cdp.send('CSS.getComputedStyleForNode', { nodeId })])
  const computed = Object.fromEntries(computedStyle.map((p) => [p.name, p.value]))
  const order = new Map()
  ;(function walk(l, path) { const full = path && l.name ? `${path}.${l.name}` : l.name ?? ''; order.set(full, l.order); l.subLayers?.forEach((s) => walk(s, l === rootLayer ? '' : full)) })(rootLayer, '')
  const top = Math.max(...order.values()) + 1

  /** One declaration, with what decides its rank. */
  const decls = []
  const collect = (style, from) => {
    for (const p of style?.cssProperties ?? []) {
      if (p.disabled || p.implicit || (!p.text && !from.attribute && !from.browser)) continue
      decls.push({ ...from, name: p.name, value: p.value, important: !!p.important || /!important\s*;?$/.test(p.text ?? ''), bad: p.parsedOk === false, at: decls.length })
    }
  }
  collect(m.attributesStyle, { where: 'an HTML attribute', rank: 0, spec: [0, 0, 0], attribute: true })
  for (const { rule, matchingSelectors } of m.matchedCSSRules ?? []) {
    const picks = matchingSelectors.map((i) => rule.selectorList.selectors[i])
    const best = picks.sort((x, y) => cmp(spec(y), spec(x)))[0]
    const layer = (rule.layers ?? []).map((l) => l.text).reverse().join('.')
    collect(rule.style, { selector: best?.text ?? rule.selectorList.text, spec: spec(best), layer, layerAt: layer ? order.get(layer) ?? 0 : top, browser: rule.origin === 'user-agent', sheet: rule.styleSheetId, line: (rule.style.range?.startLine ?? 0) + 1,
      when: [...(rule.media ?? []).map((q) => `@media ${q.text}`), ...(rule.containerQueries ?? []).map((q) => `@container ${q.text}`), ...(rule.supports ?? []).map((q) => `@supports ${q.text}`)] })
  }
  collect(m.inlineStyle, { where: 'the style attribute', inline: true, spec: [0, 0, 0], layerAt: top })

  const wins = (a, b) => {
    // Origin and importance, then inline, then layers, then specificity, then order: the cascade's own steps.
    const group = (d) => (d.browser ? (d.important ? 9 : 0) : d.attribute ? 1 : d.important ? 6 : 2)
    if (group(a) !== group(b)) return [group(a) - group(b), a.important || b.important ? 'important' : 'origin']
    if (!!a.inline !== !!b.inline) return [a.inline ? 1 : -1, 'inline']
    if (a.layerAt !== b.layerAt) return [(a.layerAt - b.layerAt) * (a.important ? -1 : 1), 'layer']
    const s = cmp(a.spec, b.spec)
    if (s) return [s, 'specificity']
    return [a.at - b.at, 'order']
  }
  const out = {}
  const mode = `${computed['writing-mode']} ${computed.direction}`
  const props = await longhands(cdp, wanted.length ? wanted : [...new Set(decls.filter((d) => !d.browser && !d.name.startsWith('--')).map((d) => d.name))], mode)
  for (const prop of props) {
    const sets = await setters(cdp, prop, [...new Set(decls.map((d) => d.name))], mode)
    const all = decls.filter((d) => sets.has(d.name)), good = all.filter((d) => !d.bad)
    const sorted = good.sort((a, b) => wins(b, a)[0])
    // `revert-layer` and `revert` win and then step aside for what lies under them.
    const aside = []
    while (/^revert(-layer)?\b/.test(sorted[0]?.value ?? '')) {
      const r = sorted.shift(); aside.push(r)
      const under = (d) => (/^revert-layer/.test(r.value) ? !(d.layerAt === r.layerAt && !!d.inline === !!r.inline && !d.browser && !d.attribute) : d.browser)
      for (let i = sorted.length - 1; i >= 0; i--) if (!under(sorted[i])) sorted.splice(i, 1)
    }
    const [winner, ...losers] = sorted
    out[prop] = { computed: computed[prop], winner, losers: losers.filter((l) => !l.browser).map((l) => ({ ...l, why: wins(winner, l)[1] })), aside, bad: all.filter((d) => d.bad) }
  }
  return { out, computed, matched: m, top }
}
const spec = (s) => (s?.specificity ? [s.specificity.a, s.specificity.b, s.specificity.c] : [0, 0, 0])
const cmp = (x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2]
/** `padding` and `padding-inline` → the sides they set, so that every way of writing one meets the others. */
const cache = new Map()
async function ask(cdp, expression) { return (await cdp.send('Runtime.evaluate', { expression, returnByValue: true })).result.value }
async function longhands(cdp, names, mode) { return ask(cdp, `(() => { const real = (${physical})(${JSON.stringify(mode)}); return [...new Set(${JSON.stringify(names)}.flatMap((n) => { const s = document.createElement('i').style; if (!n.startsWith('--')) s.setProperty(n, 'inherit'); return s.length ? [...s].map(real) : [n] }))] })()`) }
async function setters(cdp, prop, names, mode) {
  const key = (n) => `${mode}|${prop}|${n}`, need = names.filter((n) => !cache.has(key(n)))
  if (need.length) {
    const r = await ask(cdp, `(${reaches})(${JSON.stringify(need)}, ${JSON.stringify(prop)}, (${physical})(${JSON.stringify(mode)}))`)
    need.forEach((n, i) => cache.set(key(n), r[i]))
  }
  return new Set(names.filter((n) => cache.get(key(n))))
}
/** In the page: `padding-block-start` is `padding-top`, unless the text runs down the page. */
function physical(mode) {
  const [writing, dir] = mode.split(' '), down = writing.startsWith('vertical') || writing.startsWith('sideways')
  const block = !down ? ['top', 'bottom'] : writing.endsWith('lr') ? ['left', 'right'] : ['right', 'left']
  const inline = (down ? ['top', 'bottom'] : ['left', 'right']).slice(); if (dir === 'rtl') inline.reverse()
  return (n) => n.replace(/^inline-size$/, down ? 'height' : 'width').replace(/^block-size$/, down ? 'width' : 'height').replace(/^(min|max)-inline-size$/, down ? '$1-height' : '$1-width').replace(/^(min|max)-block-size$/, down ? '$1-width' : '$1-height')
    .replace(/^inset-block-(start|end)$/, (_, e) => block[+(e === 'end')]).replace(/^inset-inline-(start|end)$/, (_, e) => inline[+(e === 'end')])
    .replace(/-block-(start|end)/, (_, e) => '-' + block[+(e === 'end')]).replace(/-inline-(start|end)/, (_, e) => '-' + inline[+(e === 'end')])
    .replace(/^border-(start|end)-(start|end)-radius$/, (_, b, i) => { const c = [block[+(b === 'end')], inline[+(i === 'end')]]; const v = c.find((x) => /top|bottom/.test(x)), h = c.find((x) => /left|right/.test(x)); return `border-${v}-${h}-radius` })
    .replace(/^overflow-inline$/, down ? 'overflow-y' : 'overflow-x').replace(/^overflow-block$/, down ? 'overflow-x' : 'overflow-y')
}
/** In the page: does setting `n` set `prop`? */
function reaches(names, prop, real) {
  return names.map((n) => {
    if (n === prop) return true
    if (n.startsWith('--')) return false
    const s = document.createElement('i').style; s.setProperty(n, 'inherit')
    return [...s].some((x) => x === prop || real(x) === prop)
  })
}

/** In the page: what can stop a style that isn't a stronger rule. */
function around(el, props) {
  const notes = [], cs = getComputedStyle(el), esc = (c) => CSS.escape(c)
  const rules = []
  const walk = (list, when) => { for (const r of list) { if (r.selectorText && r.style) { rules.push({ r, when }) ; if (r.cssRules?.length) walk(r.cssRules, when) } else if (r.cssRules) walk(r.cssRules, r.conditionText ? [...when, { kind: r.constructor.name.replace('CSS', '').replace('Rule', '').toLowerCase(), text: r.conditionText, on: r.media ? matchMedia(r.media.mediaText).matches : r instanceof CSSSupportsRule ? CSS.supports(r.conditionText) : null }] : when); else if (r.styleSheet) try { walk(r.styleSheet.cssRules, when) } catch {} } }
  let unread = 0
  for (const s of [...document.styleSheets, ...document.adoptedStyleSheets]) try { walk(s.cssRules, []) } catch { unread++ }
  // Classes that no stylesheet mentions: a typo, or a utility the build never made.
  const text = rules.map(({ r }) => r.selectorText).join('\n')
  const unknown = [...el.classList].filter((c) => !text.includes('.' + esc(c)))
  if (unknown.length && !unread) notes.push({ kind: 'class', text: `No stylesheet has a rule for ${unknown.map((c) => `.${c}`).join(', ')}.` })
  // Rules for this element that are switched off just now.
  for (const p of props) for (const { r, when } of rules) {
    const off = when.find((w) => w.on === false)
    if (!off || !r.style.getPropertyValue(p)) continue
    try { if (el.matches(r.selectorText.replaceAll('&', ':scope'))) notes.push({ kind: 'off', prop: p, text: `${r.selectorText} { ${p}: ${r.style.getPropertyValue(p)} } only counts with @${off.kind} ${off.text}, which isn't so now.` }) } catch {}
  }
  // Set, and winning, and still without effect.
  const parent = el.parentElement && getComputedStyle(el.parentElement).display, inBox = /flex|grid/.test(parent ?? '')
  for (const p of props) {
    if (p === 'z-index' && cs.position === 'static' && !inBox && cs.zIndex !== 'auto') notes.push({ kind: 'effect', prop: p, text: 'z-index does nothing here: the element is position: static and not in a flex or grid box.' })
    if (/^(top|right|bottom|left)$/.test(p) && cs.position === 'static') notes.push({ kind: 'effect', prop: p, text: `${p} does nothing here: the element is position: static.` })
    if (/^(width|height|min-width|min-height|max-width|max-height|margin-top|margin-bottom)$/.test(p) && cs.display === 'inline' && !/^(IMG|VIDEO|CANVAS|SVG|INPUT|BUTTON|SELECT|TEXTAREA|IFRAME)$/i.test(el.tagName)) notes.push({ kind: 'effect', prop: p, text: `${p} does nothing here: the element is display: inline.` })
    if (/^(align-items|justify-content|row-gap|column-gap|flex-direction|flex-wrap|grid-template-.*)$/.test(p) && !/flex|grid/.test(cs.display) && !(p === 'column-gap' && cs.columnCount !== 'auto')) notes.push({ kind: 'effect', prop: p, text: `${p} does nothing here: the element is display: ${cs.display}.` })
    if (/^(flex-grow|flex-shrink|flex-basis|align-self|justify-self|order)$/.test(p) && !inBox) notes.push({ kind: 'effect', prop: p, text: `${p} does nothing here: the parent is display: ${parent}.` })
  }
  const moving = el.getAnimations().flatMap((a) => (a.effect.getKeyframes?.() ?? []).flatMap((k) => Object.keys(k)).filter((k) => !/^(offset|easing|composite|computedOffset)$/.test(k)).map((k) => k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())))
  for (const p of props) if (moving.includes(p)) notes.push({ kind: 'moving', prop: p, text: `An animation or a transition is setting ${p} just now, over every rule.` })
  // var(--x) with nothing in it.
  return { notes, unread, tag: `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${[...el.classList].slice(0, 4).map((c) => '.' + c).join('')}`, vars: Object.fromEntries(rules.filter(({ r }) => { try { return el.matches(r.selectorText.replaceAll('&', ':scope')) } catch { return false } }).flatMap(({ r }) => [...r.cssText.matchAll(/var\((--[\w-]+)/g)].map((x) => x[1])).map((v) => [v, cs.getPropertyValue(v).trim()])) }
}

const WHY = {
  important: (w, l) => (w.important && !l.important ? 'the winner has !important' : 'browser styles against the page’s'),
  origin: () => 'a page’s own rule beats the browser’s and HTML attributes',
  inline: () => 'the style attribute beats every selector',
  layer: (w, l, imp) => imp ? `with !important layers count backwards, so ${w.layer ? `layer “${w.layer}”` : 'a rule outside layers'} beats ${l.layer ? `“${l.layer}”` : 'one outside them'}` : !w.layer ? `the winner is in no layer, and yours is in “${l.layer}”: a rule outside layers beats every rule inside one, however specific` : `layer “${w.layer}” comes after “${l.layer}”`,
  specificity: (w, l) => `it is more specific, ${w.spec.join('-')} against ${l.spec.join('-')}`,
  order: () => 'same weight, and it comes later',
}

if (main) {
  const { isPw, browser } = await launch()
  const width = Number(flag('width', 1200)), page = isPw ? await (await browser.newContext({ viewport: { width, height: 800 }, colorScheme: flag('dark', false) ? 'dark' : 'light' })).newPage() : await browser.newPage()
  if (!isPw) { await page.setViewport({ width, height: 800 }); await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: flag('dark', false) ? 'dark' : 'light' }]) }
  const cdp = isPw ? await page.context().newCDPSession(page) : await page.createCDPSession()
  const sheets = new Map(), still = await calm(cdp)
  cdp.on('CSS.styleSheetAdded', ({ header }) => sheets.set(header.styleSheetId, header))
  await cdp.send('DOM.enable'); await cdp.send('CSS.enable')
  const r = await page.goto(url, { waitUntil: 'load' })
  if (r.status() >= 400) { console.error(`${url} answered ${r.status()}.`); process.exit(1) }
  await still()
  const { root } = await cdp.send('DOM.getDocument', { depth: 0 })
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector })
  const nth = Number(flag('nth', 1)) - 1
  if (!nodeIds[nth]) { console.error(`${nodeIds.length ? `Only ${nodeIds.length} on the page match` : 'Nothing on the page matches'} ${selector}.`); await browser.close(); process.exit(1) }
  if (flag('hover', false)) { await cdp.send('CSS.forcePseudoState', { nodeId: nodeIds[nth], forcedPseudoClasses: ['hover'] }) }
  const { out, computed } = await explain(cdp, nodeIds[nth], asked, sheets)
  const { object } = await cdp.send('DOM.resolveNode', { nodeId: nodeIds[nth] })
  const props = Object.keys(out)
  const { result } = await cdp.send('Runtime.callFunctionOn', { objectId: object.objectId, functionDeclaration: `function (p) { return (${around})(this, p) }`, arguments: [{ value: props }], returnByValue: true })
  const info = result.value
  const file = async (d) => {
    if (d.where) return d.where
    if (d.browser) return 'the browser'
    const h = sheets.get(d.sheet); if (!h) return ''
    if (h.ownerNode) try { const { node } = await cdp.send('DOM.describeNode', { backendNodeId: h.ownerNode }); const a = node.attributes ?? [], i = a.indexOf('data-vite-dev-id'); if (i >= 0) return a[i + 1].replace(process.cwd() + '/', ''); if (!h.sourceURL || h.isInline) return `a <style> in the page, line ${d.line}` } catch { /* gone */ }
    return `${(h.sourceURL || 'a style made by a script').replace(/^https?:\/\/[^/]+/, '').split('?')[0]}${d.line ? `:${d.line}` : ''}`
  }
  const say = (d) => `${d.name}: ${d.value}${d.important && !/!important/.test(d.value) ? ' !important' : ''}`
  if (flag('json', false)) {
    for (const r of Object.values(out)) for (const d of [r.winner, ...r.losers, ...r.aside, ...r.bad]) if (d) { d.file ??= await file(d); delete d.sheet; delete d.at; delete d.layerAt; if (d.why) d.because = WHY[d.why](r.winner, d, d.important) }
    console.log(JSON.stringify({ element: info.tag, props: out, notes: info.notes }, null, 1))
  } else {
    console.log(`\n${info.tag}   (${nth + 1} of ${nodeIds.length})`)
    // Sides that tell the same story are told once. Asked for everything, so are the parts of a shorthand.
    const told = new Map()
    for (const [p, r] of Object.entries(out)) { const k = JSON.stringify([asked.length ? r.computed : '', r.winner?.at, r.losers.map((l) => l.at)]); told.has(k) ? (told.get(k).names.push(p), told.get(k).now.add(r.computed)) : told.set(k, { names: [p], now: new Set([r.computed]), r }) }
    for (const { names, now, r } of told.values()) {
      console.log(`\n  ${!asked.length && names.length > 3 ? r.winner?.name ?? names.join(', ') : names.join(', ')}${now.size === 1 ? `: ${[...now][0]}` : ''}`)
      if (!r.winner) console.log(`    nothing sets it on this element${/^(color|font|line-height|letter|text-align|visibility|cursor|white-space|word|list-style)/.test(names[0]) ? ': it comes down from an element around it' : ': this is the starting value'}`)
      else console.log(`    wins   ${say(r.winner)}   ${r.winner.selector ?? ''}   ${await file(r.winner)}${r.winner.layer ? `   layer ${r.winner.layer}` : ''}`)
      for (const a of r.aside) console.log(`    steps aside  ${say(a)}   ${a.selector ?? ''}   ${await file(a)}`)
      for (const l of r.losers.slice(0, 6)) console.log(`    loses  ${say(l)}   ${l.selector ?? ''}   ${await file(l)}${l.layer ? `   layer ${l.layer}` : ''}\n           because ${WHY[l.why](r.winner, l, l.important)}`)
      for (const b of r.bad) console.log(`    thrown away  ${say(b)}   ${b.selector ?? ''}: the browser doesn't understand it`)
      const v = r.winner && [...String(r.winner.value).matchAll(/var\((--[\w-]+)\s*\)/g)].map((x) => x[1]).filter((n) => computed[n] === undefined && !info.vars[n])
      if (v?.length) console.log(`    ${v.join(', ')} has no value here, so the declaration counts as nothing`)
      for (const n of info.notes.filter((n) => names.includes(n.prop)).slice(0, 4)) console.log(`    note   ${n.text}`)
    }
    for (const n of info.notes.filter((n) => n.kind === 'class')) console.log(`\n  ${n.text}`)
    if (info.unread) console.log(`\n  ${info.unread} stylesheets from other sites couldn't be read for unknown classes.`)
  }
  await browser.close()
}
