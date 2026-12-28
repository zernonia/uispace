// The site in the browser: routes between pre-rendered pages without reloading, mounts live
// previews in any framework, and wires search, code views and the theme switch.
import '@uispace/theme'
import '@uispace/scenes/styles.css'
import '@uispace/pro/styles.css'
import '../../playground/src/components/demos.css'
import '../../playground/src/forms/signup.css'
import '../../playground/src/guides/shared/guides.css'
import './site.css'
import names from 'virtual:names'
import type { setupCustomize } from './customize'
import { fitDesktop } from './fit'
import { setupThemePanel, applyUserTheme } from './theme-panel'
import { getCookie, remembered, setCookie } from './cookies'
import { setupAnatomy } from './anatomy'
import { sendPick } from './picks'
import { wireSoundSwitch } from './site-sound'

applyUserTheme()
import { promptFor } from '../prompt'
import { FRAMEWORKS, EXT, loaderFor, mounterFor, type Framework } from './fw'
import { parse, page, meta, warm, card, sheetName, FW_COLORS, type Route } from './render'
import { FRAMEWORK_LABELS, fwOf, pathIn, plainPath, type Doc } from './catalog'
import { icon, fwMark } from './icons'

void import('./controls')
/** Code in colour. The highlighter comes when there is some to show. */
const highlight = async (code: string) => (await import('sugar-high')).highlight(code)
const CHECK = icon('check')
const later = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 5000 }) : setTimeout(fn, 2000))

// Every component's name and kind is here from the start; the rest of the catalogue (what each
// takes and does) and the list of their pages come with the first navigation or search.
const catalogue = () => import('virtual:catalog').then((m) => m.default)
const docOf = async (slug: string) => ((await (await import('virtual:docs')).default[slug]?.())?.default ?? null) as Doc | null

/** Follows the segmented controls whose items carry `data-<attr>` (render.ts `seg`). */
type Seg = HTMLElement & { value: string | null }
const segs = (root: ParentNode, attr: string) => [...root.querySelectorAll<Seg>('ui-segmented-control')].filter((c) => c.querySelector(`[data-${attr}]`))
function onSeg(root: ParentNode, attr: string, fn: (value: string, control: Seg) => void) {
  for (const c of segs(root, attr)) c.addEventListener('valuechange', (e) => fn((e as CustomEvent<{ value: string }>).detail.value, c))
}

const side = document.getElementById('side')!
const view = document.getElementById('view')!
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)]

// The address of the page on screen, without its hash.
let shown = location.pathname + location.search

// ---------------------------------------------------------------- framework preference

// Kept in a cookie (us-fw), like every remembered choice (see cookies.ts).
const stored = remembered('us-fw')
// The theme choice is applied by index.html's inline script; this only moves an old one across.
remembered('us-theme')
// A framework's own address (/vue/, /vue/kanban/) shows that framework, whatever was picked before.
const ownFw = (path: string) => fwOf(path.split('/')[1]) as Framework | undefined
let fw: Framework = ownFw(location.pathname) ?? ((FRAMEWORKS as readonly string[]).includes(new URLSearchParams(location.search).get('fw') ?? '') ? (new URLSearchParams(location.search).get('fw') as Framework) : (FRAMEWORKS as readonly string[]).includes(stored ?? '') ? (stored as Framework) : 'react')
// Someone who picked a framework, or came to its address, is shown it: links to components lead to
// their address in it. Anyone else sees the pages that speak for all six.
let settled = !!stored || !!ownFw(location.pathname)
const scoped = (path: string) => (settled && path.startsWith('/c/') ? pathIn(path, fw) : path)
/** A link keeps to the framework showing, but for the row that offers the others. (A page served in
 *  one framework links to it, and may have been switched since.) */
const keepTo = (a: HTMLAnchorElement) => {
  const to = a.dataset.fwRow ? a.pathname : scoped(plainPath(a.pathname))
  if (to !== a.pathname && to !== plainPath(a.pathname)) a.pathname = to
}
// The favicon is the logo in the current accent colour.
const paintFavicon = () => {
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#5b4bdb'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="1.5" y="1.5" width="29" height="29" rx="8.5" fill="none" stroke="${accent}" stroke-width="3"/><rect x="8" y="8" width="16" height="16" rx="4" fill="${accent}"/></svg>`
  let link = document.querySelector<HTMLLinkElement>('link[rel=icon]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.append(link)
  }
  link.type = 'image/svg+xml'
  link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/** HQ analytics (index.html loads it, deferred); a no-op until it has. */
const track = (name: string, props: Record<string, string> = {}) =>
  (window as unknown as { hq?: { track: (n: string, p: object) => void } }).hq?.track(name, props)

/** Visitors by framework (HQ groups events by name, unique visitors each): framework_<fw>,
 *  once a session per framework, for a framework the visitor chose (a pick, a ?fw= link or a
 *  choice remembered from before). The default (React, never chosen) sends nothing, so it is
 *  not overcounted. */
const trackFw = (f: string) => {
  try {
    const key = `us-fw-tracked-${f}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
  } catch {}
  track(`framework_${f}`)
}
const setFw = (next: Framework) => {
  if (next !== fw) track('framework_switch', { from: fw, to: next })
  const before = getCookie('us-fw')
  settled = true
  fw = next
  document.documentElement.dataset.fw = next
  paintFavicon()
  setCookie('us-fw', next)
  trackFw(next)
  sendPick(next, (FRAMEWORKS as readonly string[]).includes(before ?? '') ? (before as Framework) : null)
  for (const n of document.querySelectorAll('.fw-nudge')) n.dispatchEvent(new Event('fw-chosen'))
  if (!document.querySelector('.fw-nudge')) delete document.documentElement.dataset.fwNew
}
if (document.documentElement.dataset.fw !== fw) document.documentElement.dataset.fw = fw
// Reading the accent makes the browser lay out the whole page: at the start that waits until it is idle.
later(paintFavicon)
if (/(?:^|; )us-fw=/.test(document.cookie) || ownFw(location.pathname) || new URLSearchParams(location.search).has('fw')) addEventListener('load', () => trackFw(fw))
const syncFwButtons = () => {
  for (const s of document.querySelectorAll<HTMLElement & { value: string | null }>('ui-select[data-fw-select]')) if (s.value !== fw) s.value = fw
  const chosen = document.querySelector<HTMLElement>(`ui-select-item[data-fw="${fw}"]`)
  for (const l of document.querySelectorAll<HTMLElement>('[data-fw-label]')) l.textContent = FRAMEWORK_LABELS[fw]
  // Only the toggles say which is pressed; a link that also picks a framework is still a link.
  for (const b of document.querySelectorAll<HTMLElement>('button[data-fw-pick]')) b.setAttribute('aria-pressed', String(b.dataset.fwPick === fw))
  for (const d of document.querySelectorAll<HTMLElement>('[data-fw-logo]')) {
    d.style.setProperty('--fw', chosen?.dataset.color ?? '')
    d.innerHTML = chosen?.querySelector('.fw-logo')?.innerHTML ?? ''
  }
}

/** A component page as Markdown, in the chosen framework: the page's Markdown (written for React,
 *  as /c/<slug>/index.md and llms-full.txt serve it) with its install line and usage swapped for
 *  this framework's. Templates keep their React page file, which says so. */
const MD_LANG: Record<string, string> = { react: 'tsx', vue: 'vue', svelte: 'svelte', solid: 'tsx', angular: 'ts', web: 'ts' }
async function pageMarkdown(slug: string, f: Framework = fw) {
  const doc = await docOf(slug)
  if (!doc) return null
  let md = doc.markdown
  const react = doc.install?.react, mine = doc.install?.[f]
  if (react && mine) md = md.replace(`\`\`\`bash\npnpm add ${react.join(' ')}\n\`\`\``, `\`\`\`bash\npnpm add ${mine.join(' ')}\n\`\`\``)
  if (doc.usage?.react && doc.usage[f]) md = md.replace(`## Usage (React)\n\n\`\`\`tsx\n${doc.usage.react}\n\`\`\``, `## Usage (${FRAMEWORK_LABELS[f]})\n\n\`\`\`${MD_LANG[f]}\n${doc.usage[f]}\n\`\`\``)
  return md
}

function changeFw(next: Framework) {
  // Choosing the one already showing still counts as a choice (remembered, counted, nudge closed).
  if (next === fw) return setFw(next)
  setFw(next)
  syncFwButtons()
  // A component's page and a framework's own page move to the address of the one picked.
  const to = pathIn(location.pathname, next)
  if (to !== location.pathname) {
    history.replaceState(history.state, '', to + location.hash)
    const route = parse(to)
    // Served in one framework (the Worker took the other five out): drawn again, with all of them.
    if (route.page === 'for' || view.hasAttribute('data-one-fw')) return void render(route, false)
    shown = to
    view.dataset.route = to
    void catalogue().then((c) => meta(c, route)).then((m) => {
      if (location.pathname !== to) return
      document.title = m.title
      $('meta[name=description]')?.setAttribute('content', m.description)
    })
  }
  remountPreviews()
  const url = new URL(location.href)
  if (url.searchParams.has('fw')) {
    url.searchParams.set('fw', fw)
    history.replaceState(history.state, '', url)
    shown = location.pathname + location.search
  }
}

// Every preview mounts again (in the chosen framework, with the current colours).
function remountPreviews() {
  waiting.clear()
  stopAll(cards)
  for (const el of document.querySelectorAll<HTMLElement>('[data-preview]')) {
    delete el.dataset.mounted
    el.innerHTML = '<span class="card-loading" aria-hidden="true"></span>'
  }
  lazyPreviews(document)
  onStageFw?.(fw)
}

// The framework selects: one choice for the whole site, re-mounting every preview in it.
document.addEventListener('valuechange', (e) => {
  const select = (e.target as Element).closest?.('ui-select[data-fw-select]')
  const value = (e as CustomEvent<{ value: string | null }>).detail?.value
  if (select && value) changeFw(value as Framework)
}, true) // capture: the event doesn't bubble

// The home hero's framework tiles pick too.
document.addEventListener('click', (e) => {
  const pick = (e.target as Element).closest?.<HTMLElement>('[data-fw-pick]')
  if (pick?.dataset.fwPick) changeFw(pick.dataset.fwPick as Framework)
})

// The wordmark hops once a hover (or keyboard focus), and lands even if the pointer leaves.
// Moving between its letters doesn't count as a new hover: it re-arms once the pointer is out.
const overBrand = new WeakSet<Element>()
const brandHop = (e: Event) => {
  const brand = (e.target as Element).closest?.<HTMLElement>('a.brand')
  if (!brand || overBrand.has(brand)) return
  overBrand.add(brand)
  if (brand.hasAttribute('data-hop') || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  brand.setAttribute('data-hop', '')
  const land = () => brand.removeAttribute('data-hop')
  brand.querySelector('.brand-word span:last-child')?.addEventListener('animationend', land, { once: true })
  setTimeout(land, 1400)
}
const leaveBrand = (e: Event) => {
  const brand = (e.target as Element).closest?.('a.brand')
  const to = (e as PointerEvent | FocusEvent).relatedTarget as Node | null
  if (brand && !(to && brand.contains(to))) overBrand.delete(brand)
}
document.addEventListener('pointerover', brandHop)
document.addEventListener('focusin', brandHop)
document.addEventListener('pointerout', leaveBrand)
document.addEventListener('focusout', leaveBrand)

// ---------------------------------------------------------------- mounting previews

const getMounter = mounterFor
// Live mounts, kept apart so the stage can change framework without touching the cards.
const cards: (() => void)[] = []

// For `pnpm shots`: one block or template mounted alone at desktop width, on top of the page.
;(window as unknown as { __uvShot: (slug: string) => Promise<HTMLElement> }).__uvShot = async (slug) => {
  document.querySelector('#us-shot')?.remove()
  // Any component can come here: with the whole stylesheet, not this page's.
  const whole = sheetNow()?.dataset.pageCss
  if (whole) wearSheet(await fetchSheet(whole))
  const box = document.createElement('div')
  box.id = 'us-shot'
  box.style.cssText = 'position:absolute;top:0;left:0;width:1280px;min-height:100vh;box-sizing:border-box;z-index:2147483647;background:var(--ui-background,var(--bg))'
  document.body.append(box)
  await mountInto(box, slug, 'react', [])
  const frame = box.querySelector<HTMLElement>('.frame')!
  frame.style.cssText = 'width:1280px;scale:none;margin:0'
  return frame
}
const stageMounts: (() => void)[] = []
let onStageFw: ((f: Framework) => void) | undefined

async function mountInto(el: HTMLElement, slug: string, f: Framework, bucket: (() => void)[]) {
  el.dataset.loading = ''
  const load = await loaderFor(f, slug)
  delete el.dataset.loading
  el.replaceChildren()
  const frame = document.createElement('div')
  frame.className = 'frame'
  frame.dataset.usPlain = ''
  // UI SDK's examples bring bare buttons and fields of their own (demos.css styles them).
  if (slug === 'form-kitchen-sink' || slug.startsWith('form-example') || names.find((c) => c.slug === slug.split('--')[0])?.kind === 'primitive') frame.dataset.primitive = ''
  el.append(frame)
  if (!load) {
    frame.textContent = `No ${FRAMEWORK_LABELS[f]} example yet.`
    return
  }
  try {
    // The mounter first: Angular's JIT compiler must be loaded before any component module.
    const mount = await getMounter(f)
    const mod = await load()
    if (!frame.isConnected) return
    const stop = mount(frame, mod)
    bucket.push(() => { try { stop() } catch {} })
    // Blocks and templates render at desktop width and scale down to their stage (their cards
    // are screenshots: see render.ts).
    const kind = names.find((c) => c.slug === slug.split('--')[0])?.kind
    if ((kind === 'block' || kind === 'template') && !el.classList.contains('card-preview')) {
      bucket.push(fitDesktop(el, frame))
    } else if (el.classList.contains('card-preview') && kind !== 'three' && kind !== 'webgl') {
      bucket.push(fitCard(el, frame, CANVAS, kind !== 'chart'))
      // Demos that show nothing until asked: press their buttons once, so the card shows them working.
      const press = CARD_PRESS[slug]
      if (press) {
        // The card is a link: these presses must not follow it.
        el.addEventListener('click', (e) => e.preventDefault())
        const t = setTimeout(() => {
          for (const label of press) [...frame.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === label)?.click()
        }, 500)
        bucket.push(() => clearTimeout(t))
      }
    }
    // On the page itself too, a sheet or a toast stack starts out showing, not as an empty stage.
    if (el.classList.contains('stage-preview') && STAGE_PRESS[slug]) {
      const t = setTimeout(() => {
        for (const label of STAGE_PRESS[slug]) [...frame.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === label)?.click()
      }, 600)
      bucket.push(() => clearTimeout(t))
    }
    const wall = frame.querySelector<HTMLElement>('[data-slot="kitchen-sink"]')
    if (wall) {
      wall.dataset.masonry = ''
      const laid = (await import('@uispace/core/masonry')).masonry(wall, { columnWidth: 256, maxColumns: 3, gap: 14, pack: 'level' })
      bucket.push(() => laid.destroy())
    }
    el.dataset.mounted = f
  } catch (error) {
    frame.textContent = 'This preview failed to load.'
    console.error(`[${f}/${slug}]`, error)
  }
}

// Card previews lay the example out on a fixed 440px canvas, then scale it so the whole thing
// fits the card with a margin: big examples shrink, tiny ones (a badge, a key) grow a little.
const CANVAS = 440
const PHONE_CANVAS = 340
const CARD_PRESS: Record<string, string[]> = { toaster: ['Show a toast', 'Show a toast', 'Show a toast'], sheet: ['Open'] }
const STAGE_PRESS: Record<string, string[]> = { toaster: ['Show a toast', 'Show a toast'], sheet: ['Open'] }
// Blocks use a desktop-wide canvas: what they draw fills the card's width, short ones sit in
// the middle and tall ones show their top.
function fitCard(el: HTMLElement, frame: HTMLElement, canvas = CANVAS, narrow = true) {
  const block = canvas !== CANVAS
  el.dataset.fit = block ? 'block' : ''
  // A phone's one-column card is narrower than the canvas: lay the demo out at about that width
  // so it shows near 1:1 instead of shrinking.
  // (Charts keep the wide canvas: they draw at a set width.)
  if (!block && narrow && el.clientWidth && el.clientWidth < 480) canvas = PHONE_CANVAS
  frame.style.setProperty('--canvas', `${canvas}px`)
  let tall = (canvas * 10.5) / 16
  const measure = () => {
    if (!frame.isConnected) return
    // The card's own shape (taller on phones): the canvas is as tall as the card.
    if (!block && el.clientWidth) {
      tall = (canvas * el.clientHeight) / el.clientWidth
      frame.style.setProperty('--tall', `${tall}px`)
    }
    const base = el.clientWidth / canvas
    const now = Number(frame.style.getPropertyValue('--s')) || base
    const f = frame.getBoundingClientRect()
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    // Everything drawn, a few levels deep: a wrapper can be narrower than what overflows it.
    // Clipping containers (a marquee, a scroller) count as their own box.
    const visit = (n: Element, depth: number) => {
      for (const c of n.children) {
        const cs = getComputedStyle(c)
        if (cs.position === 'fixed' || cs.visibility === 'hidden' || (c instanceof HTMLCanvasElement && cs.position === 'absolute')) continue
        if (cs.display !== 'contents') {
          const r = c.getBoundingClientRect()
          if (r.width && r.height) {
            x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom)
          }
          if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible' || c instanceof SVGElement) continue
        }
        if (depth < 5) visit(c, depth + 1)
      }
    }
    visit(frame, 0)
    if (x0 === Infinity) return
    // Size and offset of the content on the unscaled canvas.
    const w = (x1 - x0) / now, h = (y1 - y0) / now
    const cx = ((x0 + x1) / 2 - (f.left + f.width / 2)) / now, cy = ((y0 + y1) / 2 - (f.top + f.height / 2)) / now
    if (block) {
      const kw = canvas / w, kh = (tall * 0.92) / h
      const k = Math.max(Math.min(kw * 0.97, kh), Math.min(kw, 1) * 0.72)
      frame.style.setProperty('--s', String(base * k))
      frame.style.setProperty('--dx', `${-cx}px`)
      // Taller than the card: show its top; otherwise centre it.
      const top = (y0 - f.top) / now - tall / 2
      frame.style.setProperty('--dy', h * k > tall * 0.92 ? `${-tall / 2 + 24 / k - top}px` : `${-cy}px`)
      return
    }
    const room = 0.86
    // Small demos (a button, a toggle) grow a little on desktop; on the phone canvas the card is
    // already about 1:1, and they stay at their real size.
    const k = Math.min(canvas === PHONE_CANVAS ? 1 : 1.6, (canvas * room) / w, (tall * room) / h)
    frame.style.setProperty('--s', String(base * k))
    // Centre what is drawn, even when it sits off-centre on the canvas.
    frame.style.setProperty('--dx', `${-cx}px`)
    frame.style.setProperty('--dy', `${-cy}px`)
  }
  frame.style.setProperty('--s', String(el.clientWidth / canvas))
  let raf = 0
  const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure) }
  const timers = [0, 350, 1200, 2600].map((ms) => setTimeout(later, ms))
  const ro = new ResizeObserver(later)
  ro.observe(el)
  for (const c of frame.children) ro.observe(c)
  return () => { ro.disconnect(); timers.forEach(clearTimeout); cancelAnimationFrame(raf) }
}

const stopAll = (list: (() => void)[]) => { for (const stop of list.splice(0)) stop() }

let stopUtilities: (() => void) | undefined
let stopHeroPicks: (() => void) | undefined
let stopSound: (() => void) | undefined
let stopOwn: (() => void) | undefined
let stopGettingStarted: (() => void) | undefined
let stopNotFound: (() => void) | undefined
function teardown() {
  stopUtilities?.()
  stopHeroPicks?.()
  stopHeroPicks = undefined
  stopSound?.()
  stopSound = undefined
  stopOwn?.()
  stopOwn = undefined
  stopUtilities = undefined
  stopGettingStarted?.()
  stopGettingStarted = undefined
  stopNotFound?.()
  stopNotFound = undefined
  waiting.clear()
  onStageFw = undefined
  stopAll(cards)
  stopAll(stageMounts)
}

// Cards mount their previews, in the chosen framework, once they come near the screen. Watched by
// scrolling, not with an IntersectionObserver: while a page has one, any animation on it (a spinner,
// the hero's tiles) wakes the main thread for every frame.
const waiting = new Set<HTMLElement>()
let looking = 0
const look = () => {
  if (waiting.size) looking ||= requestAnimationFrame(() => {
    looking = 0
    for (const el of waiting) {
      if (!el.isConnected) { waiting.delete(el); continue }
      const r = el.getBoundingClientRect()
      if (!r.width || r.bottom < -300 || r.top > innerHeight + 300) continue
      waiting.delete(el)
      void mountInto(el, el.dataset.preview!, fw, cards)
    }
  })
}
addEventListener('scroll', look, { passive: true, capture: true })
addEventListener('resize', look, { passive: true })
// What was hidden or further down can come near without scrolling.
new ResizeObserver(look).observe(view)
function lazyPreviews(root: ParentNode) {
  for (const el of $$('[data-preview]:not([data-mounted])', root)) waiting.add(el)
  look()
}

// ---------------------------------------------------------------- code

// A component's files as text, one framework at a time, fetched when code is first shown.
type Code = { source?: string; usage: Record<string, string | undefined> }
const texts = new Map<string, Promise<Code>>()
const textOf = (slug: string, f: Framework) => {
  const at = `/code/${f}/${slug}.json`
  if (!texts.has(at)) texts.set(at, fetch(at).then((r) => (r.ok ? (r.json() as Promise<Code>) : Promise.reject(new Error(at)))).catch((e) => { texts.delete(at); throw e }))
  return texts.get(at)!
}

async function codeFor(id: string, f: Framework, file: 'usage' | 'source') {
  const slug = id.split('--')[0]
  const entry = names.find((c) => c.slug === slug)!
  const { source, usage } = await textOf(slug, f)
  const shown = (name: string, text: string | undefined) => ({ name, load: text === undefined ? undefined : async () => text })
  // Templates: the page file, and the content file it imports.
  if (entry.kind === 'template') {
    if (file === 'source') return shown('content.ts', source)
    return shown(f === 'vue' ? 'Page.vue' : f === 'svelte' ? 'Page.svelte' : f === 'angular' ? 'page.component.ts' : f === 'web' ? 'page.ts' : 'Page.tsx', usage[id])
  }
  if (file === 'source') return entry.pro ? null : shown(`${slug}.${EXT[f]}`, source)
  return shown(`example.${EXT[f]}`, usage[id])
}

// ---------------------------------------------------------------- toast

const log = document.getElementById('log')!
let hideLog: ReturnType<typeof setTimeout>
const toast = (text: string) => {
  log.textContent = text
  log.toggleAttribute('data-show', true)
  clearTimeout(hideLog)
  hideLog = setTimeout(() => log.removeAttribute('data-show'), 2200)
}
addEventListener('us-log', (e) => toast((e as CustomEvent<string>).detail))

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-sponsor]')
  if (link) track('sponsor_click', { sponsor: link.dataset.sponsor!, path: location.pathname })
})

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    track('copy', { path: location.pathname, fw: document.documentElement.dataset.fw ?? '' })
    return true
  } catch {
    return false
  }
}

// ---------------------------------------------------------------- pages

/** First visit, framework never chosen: a one-time bar over the component's preview saying which
 *  framework it shows, with the six to pick from. Gone for good once they pick (here or anywhere)
 *  or close it. */
function fwNudge(root: HTMLElement) {
  // In the page from the start (render.ts), shown by index.html's script on a first visit.
  const bar = root.querySelector<HTMLElement>('.fw-nudge')
  if (!bar || document.documentElement.dataset.fwNew === undefined) return
  bar.querySelector('b')!.textContent = FRAMEWORK_LABELS[fw]
  let gone = false
  const close = (how: string) => {
    if (gone) return
    gone = true
    try { localStorage.setItem('us-fw-nudge', '1') } catch {}
    track(`fw_nudge_${how}`)
    bar.dataset.leaving = ''
    setTimeout(() => { bar.remove(); delete document.documentElement.dataset.fwNew }, 450)
  }
  bar.addEventListener('fw-chosen', () => close('pick'))
  bar.querySelector('.fw-nudge-close')!.addEventListener('click', () => close('close'))
  track('fw_nudge_shown')
}

function enhanceDetail(root: HTMLElement) {
  fwNudge(root)
  const slug = root.dataset.slug!
  const pro = root.dataset.pro === 'true'
  const stage = $('[data-stage]', root)!
  const codeBox = $('.stage-code', root)!
  const code = $('[data-code]', root)!
  const codeName = $('[data-code-name]', root)!
  const openPreview = $<HTMLAnchorElement>('[data-open-preview]', root)
  let file: 'usage' | 'source' = 'usage'
  let current = ''
  let cz: ReturnType<typeof setupCustomize> | undefined

  const showCode = async () => {
    // Customizing: the example is the code for what the panel has set.
    if (file === 'usage' && cz?.active()) {
      current = cz.code()
      codeName.textContent = `example.${EXT[fw]}`
      code.innerHTML = await highlight(current)
      return
    }
    const spec = await codeFor(slug, fw, file)
    codeName.textContent = spec ? spec.name : ''
    if (!spec) {
      current = ''
      code.innerHTML = `<span class="locked">${icon('lock')}The component source comes with <a href="/pricing/">uispace Pro</a>. The usage example is free.</span>`
      return
    }
    if (!spec.load) {
      current = ''
      code.textContent = `No ${FRAMEWORK_LABELS[fw]} file yet.`
      return
    }
    const text = await spec.load()
    current = text.trim()
    const shown = await highlight(current)
    if (current === text.trim()) code.innerHTML = shown
  }
  const select = (next: Framework) => {
    if (openPreview) openPreview.href = `/preview/${slug}/?fw=${next}`
    stopAll(stageMounts)
    if (cz?.isOpen() && cz.refresh()) void 0
    else void mountInto(stage, slug, next, stageMounts)
    void showCode()
  }
  onStageFw = select
  // The Edit props panel (its controls, every component's sample data and map shapes) is fetched
  // when the pointer or the focus reaches its button, so it is usually here by the press.
  let fetching: Promise<void> | undefined
  const customizer = () => (fetching ??= (async () => {
    const [doc, { setupCustomize }] = await Promise.all([docOf(slug), import('./customize')])
    if (!doc || !root.isConnected) return
    cz = setupCustomize({
      root,
      slug,
      name: doc.name,
      props: doc.props,
      events: doc.events.map((e) => e.name),
      live: doc.live,
      stage,
      fw: () => fw,
      remountDemo: () => {
        stopAll(stageMounts)
        void mountInto(stage, slug, fw, stageMounts)
      },
      keep: (stop) => stageMounts.push(stop),
      onChange: () => void showCode(),
      toast,
    })
  })().catch(() => { fetching = undefined }))
  const props = $<HTMLButtonElement>('[data-customize]', root)
  for (const type of ['pointerenter', 'pointerdown', 'focus'] as const) props?.addEventListener(type, () => void customizer())
  props?.addEventListener('click', () => { if (!cz) void customizer().then(() => cz && props.click()) })
  // Blocks: preview at desktop, tablet or phone width.
  onSeg(root, 'viewport', (v) => (stage.dataset.viewport = v))
  onSeg(root, 'view', (v) => {
    $('.stage', root)!.dataset.view = v
    stage.hidden = v !== 'preview'
    codeBox.hidden = v !== 'code'
  })
  for (const t of $$('[data-file]', root)) {
    t.addEventListener('click', () => {
      file = t.dataset.file as 'usage' | 'source'
      for (const o of $$('[data-file]', root)) o.setAttribute('aria-selected', String(o === t))
      void showCode()
    })
  }
  // A prompt for an AI coding agent: the registry item for this framework, as instructions.
  $('[data-copy-ai]', root)?.addEventListener('click', async () => {
    try {
      const res = await fetch(`/r/${fw}/${slug}.json`)
      if (!res.ok) throw new Error(String(res.status))
      const item = await res.json()
      if (cz?.active()) item.usage = cz.code()
      const ok = await copyText(promptFor(item, fw, FRAMEWORK_LABELS[fw]))
      toast(ok ? `Copied a ${FRAMEWORK_LABELS[fw]} prompt for your AI agent` : 'Copy failed')
    } catch {
      toast('The prompt is not available here yet')
    }
  })
  $('[data-copy-code]', root)?.addEventListener('click', async () => {
    if (!current) await showCode()
    if (!current) return toast(pro && file === 'source' ? 'The source comes with Pro' : 'Nothing to copy')
    const ok = await copyText(current)
    toast(ok ? `Copied ${codeName.textContent}` : 'Copy failed: select the code instead')
    const label = $('[data-copy-label]', root)
    const mark = $('[data-copy-icon]', root)
    if (ok && label) {
      const was = mark?.innerHTML ?? ''
      label.textContent = 'Copied'
      if (mark) mark.innerHTML = CHECK
      setTimeout(() => {
        label.textContent = 'Copy code'
        if (mark) mark.innerHTML = was
      }, 1400)
    }
  })
  select(fw)
  enhanceSnippets(root)
  enhanceDocs(root, slug)
  setupAnatomy(root)
}

// The docs sections: package-manager tabs, demo code views, Copy Markdown and the
// on-this-page outline that follows the scroll.
function enhanceDocs(root: HTMLElement, slug: string) {
  let pm = remembered('us-pm') ?? 'pnpm'
  // Every install snippet on the page follows the last package manager picked.
  const showPm = () => {
    for (const c of segs(root, 'pm')) if (c.value !== pm) c.value = pm
    for (const c of $$('[data-pm-code]', root)) c.hidden = c.dataset.pmCode !== pm
  }
  onSeg(root, 'pm', (v) => {
    pm = v
    setCookie('us-pm', pm)
    // The inline script in index.html sets pages rendered later from this.
    document.documentElement.dataset.pm = pm
    showPm()
  })
  showPm()
  // Each install box copies its own command (the CLI and the manual install both have one).
  for (const button of $$('[data-copy-install]', root)) button.addEventListener('click', async () => {
    const box = button.closest<HTMLElement>('.snippet') ?? root
    const code = $(`[data-pm-code="${pm}"][data-fw-code="${fw}"]`, box)?.textContent ?? ''
    const ok = await copyText(code)
    const label = button.querySelector('span')!
    label.textContent = ok ? 'Copied' : 'Failed'
    setTimeout(() => (label.textContent = 'Copy'), 1400)
  })
  // Installation: the CLI or the manual steps.
  onSeg(root, 'install-way', (v) => {
    for (const w of $$('.install-ways', root)) w.dataset.installWay = v
  })
  $('[data-copy-source]', root)?.addEventListener('click', (e) => {
    e.preventDefault()
    $<HTMLButtonElement>('[data-file="source"]', root)?.click()
    $<HTMLButtonElement>('[data-copy-code]', root)?.click()
  })
  $('[data-copy-markdown]', root)?.addEventListener('click', async (e) => {
    // currentTarget is gone after the first await.
    const label = (e.currentTarget as HTMLElement).querySelector('span')!
    const md = await pageMarkdown(slug)
    const ok = md ? await copyText(md) : false
    toast(ok ? `Copied the page as Markdown, for ${FRAMEWORK_LABELS[fw]}` : 'Copy failed')
    if (ok) {
      label.textContent = 'Copied'
      setTimeout(() => (label.textContent = 'Copy Markdown'), 1400)
    }
  })
  // Demo blocks: preview (mounted lazily like the cards) or code, in the chosen framework.
  for (const demo of $$('.demo', root)) {
    const id = demo.dataset.demo!
    const stage = $('[data-demo-stage]', demo)!
    stage.dataset.preview = id
    if (demo.dataset.kind !== 'block' && demo.dataset.kind !== 'template') keepHeight(stage, id)
    const codeBox = $('.demo-code', demo)!
    const code = $('[data-demo-code]', demo)!
    onSeg(demo, 'demo-view', async (v) => {
      stage.hidden = v !== 'preview'
      codeBox.hidden = v !== 'code'
      if (v === 'code') {
        const spec = await codeFor(id, fw, 'usage')
        code.innerHTML = spec?.load ? await highlight((await spec.load()).trim()) : `No ${FRAMEWORK_LABELS[fw]} file yet.`
      }
    })
    const open = $<HTMLAnchorElement>('[data-demo-open]', demo)
    open?.addEventListener('click', () => (open.href = `/preview/${id}/?fw=${fw}`))
  }
  lazyPreviews(root)
  wireToc(root)
}

/** A demo grows to its content once it mounts, which moved the page below it (and a page
 *  restored mid-scroll jumped). Its last height is remembered, so a revisit reserves it. */
const HEIGHTS = 'us-demo-heights'
let heights: Record<string, number> | undefined
function keepHeight(stage: HTMLElement, id: string) {
  try {
    heights ??= JSON.parse(localStorage.getItem(HEIGHTS) ?? '{}') as Record<string, number>
  } catch {
    heights = {}
  }
  const known = heights[id]
  if (known) stage.style.minHeight = `${known}px`
  let timer: ReturnType<typeof setTimeout> | undefined
  const ro = new ResizeObserver(() => {
    if (stage.hidden || stage.querySelector('.card-loading')) return
    clearTimeout(timer)
    // Wait for entrance motion to settle, then remember the height it came to.
    timer = setTimeout(() => {
      stage.style.minHeight = ''
      const h = Math.round(stage.offsetHeight)
      stage.style.minHeight = known && Math.abs(known - h) < 2 ? `${known}px` : ''
      if (!h || heights![id] === h) return
      heights![id] = h
      try {
        localStorage.setItem(HEIGHTS, JSON.stringify(heights))
      } catch {}
    }, 1200)
  })
  ro.observe(stage)
}

function wireToc(root: HTMLElement) {
  const toc = $('.toc', root)
  if (!toc) return
  const links = $$<HTMLAnchorElement>('[data-toc]', toc)
  const marker = $('.toc-marker', toc)!
  const targets = links.map((a) => document.getElementById(a.dataset.toc!)).filter(Boolean) as HTMLElement[]
  let current = ''
  const mark = (id: string) => {
    if (id === current) return
    current = id
    for (const a of links) a.toggleAttribute('aria-current', a.dataset.toc === id)
    const a = links.find((l) => l.dataset.toc === id)
    const group = a?.closest('details')
    if (group && !group.open && a?.classList.contains('toc-sub')) group.open = true
    const visible = a && a.offsetParent ? a : group?.querySelector('summary a') as HTMLElement | null
    if (visible) {
      marker.style.transform = `translateY(${visible.offsetTop}px)`
      marker.style.height = `${visible.offsetHeight}px`
      marker.style.opacity = '1'
    }
  }
  const spy = () => {
    const line = innerHeight * 0.28
    let id = targets[0]?.id ?? ''
    for (const t of targets) if (t.getBoundingClientRect().top <= line) id = t.id
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = targets.at(-1)?.id ?? id
    if (targets[0] && targets[0].getBoundingClientRect().top > line) id = ''
    mark(id)
    if (!id) marker.style.opacity = '0'
  }
  addEventListener('scroll', spy, { passive: true })
  for (const d of $$<HTMLDetailsElement>('details', toc)) d.addEventListener('toggle', () => { const was = current; current = ''; mark(was) })
  stageMounts.push(() => removeEventListener('scroll', spy))
  for (const a of links) a.addEventListener('click', (e) => {
    const t = document.getElementById(a.dataset.toc!)
    if (!t) return
    e.preventDefault()
    document.documentElement.dataset.laid = ''
    t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
    history.replaceState(history.state, '', `#${t.id}`)
  })
  for (const h of $$<HTMLAnchorElement>('.doc-section > h2 > a', root)) h.addEventListener('click', () => history.replaceState(history.state, '', h.getAttribute('href')!))
  // With the frame's other work done, and still before it is painted.
  requestAnimationFrame(() => { if (toc.isConnected) spy() })
}

function enhanceBrowse(root: HTMLElement) {
  const input = $<HTMLInputElement>('#browse-search', root)!
  const body = $('#browse-body', root)!
  const results = $('#browse-results', root)!
  const route = parse(location.pathname, location.search) as Extract<Route, { page: 'browse' }>
  let sort: 'recent' | 'az' = 'recent'
  const update = async () => {
    const q = input.value.trim().toLowerCase()
    const filtering = !!q || sort === 'az'
    body.hidden = filtering
    results.hidden = !filtering
    if (!filtering) {
      lazyPreviews(body)
      return
    }
    const catalog = await catalogue()
    if (!root.isConnected || q !== input.value.trim().toLowerCase()) return // typed on meanwhile
    let list = catalog.filter((c) => (!route.kind || c.kind === route.kind) && (!q || `${c.title} ${c.slug} ${c.description} ${c.kind}`.toLowerCase().includes(q)))
    if (sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title))
    stopAll(cards)
    waiting.clear()
    for (const el of $$('[data-preview][data-mounted]', body)) delete el.dataset.mounted
    results.innerHTML = list.length ? `<p class="result-count">${list.length} component${list.length === 1 ? '' : 's'}</p><div class="grid">${list.map(card).join('')}</div>` : `<p class="result-count">No components match “${input.value}”.</p>`
    lazyPreviews(results)
    const url = new URL(location.href)
    if (q) url.searchParams.set('q', input.value.trim())
    else url.searchParams.delete('q')
    history.replaceState(history.state, '', url)
    shown = location.pathname + location.search
  }
  input.addEventListener('input', update)
  onSeg(root, 'sort', (v) => {
    sort = v as 'recent' | 'az'
    update()
  })
  if (input.value) update()
  // Block categories filter the grid in place.
  for (const b of $$('[data-block-cat]', root)) {
    b.addEventListener('click', () => {
      const cat = b.dataset.blockCat!
      for (const o of $$('[data-block-cat]', root)) o.toggleAttribute('aria-current', o === b)
      for (const c of $$<HTMLElement>('.grid.blocks .card', root)) {
        const entry = names.find((e) => e.slug === c.dataset.slug)
        c.hidden = !!cat && entry?.category !== cat
      }
      lazyPreviews(root)
    })
  }
}

function enhanceSnippets(root: HTMLElement) {
  for (const b of $$('[data-copy-text]', root)) {
    b.addEventListener('click', async () => {
      const ok = await copyText(b.dataset.copyText!)
      const label = b.querySelector('span')!
      label.textContent = ok ? 'Copied' : 'Failed'
      setTimeout(() => (label.textContent = 'Copy'), 1400)
    })
  }
  // Shell commands stay plain: the highlighter reads them as JavaScript (`//` in a URL would
  // start a comment).
  const plain = $$('.snippet:not(.install, [data-plain]) code', root)
  if (plain.length) void import('sugar-high').then(({ highlight }) => { for (const c of plain) c.innerHTML = highlight(c.textContent ?? '') })
}

/** The 404 page: the address that missed, up to three pages whose names it looks like, the
 *  search button, and the rippling picture (loaded only here). */
function enhanceNotFound(root: HTMLElement) {
  const path = decodeURI(location.pathname)
  const code = $('.nf-path', root)
  if (code) code.textContent = path
  track('404', { path })
  const words = path.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2)
  // Edit distance, so a typo (buttn) still finds its page (button).
  const dist = (a: string, b: string) => {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i)
    for (let i = 1; i <= a.length; i++) {
      const next = [i]
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      row = next
    }
    return row[b.length]
  }
  const score = (text: string) => {
    const parts = text.split(/[^a-z0-9]+/)
    return words.reduce((n, w) => {
      if (text.includes(w)) return n + w.length
      const near = Math.min(...parts.map((p) => dist(w, p)))
      return n + (near <= (w.length > 5 ? 2 : 1) ? w.length - near : 0)
    }, 0)
  }
  const hits = names
    .map((e) => ({ e, s: score(`${e.slug} ${e.title.toLowerCase()}`) }))
    .filter((h) => h.s > 0)
    .sort((a, b) => b.s - a.s || a.e.slug.length - b.e.slug.length)
    .slice(0, 3)
  const box = $('.nf-suggest', root)
  if (box && hits.length) {
    $('ul', box)!.innerHTML = hits.map(({ e }) => `<li><a href="/c/${e.slug}/">${e.title}</a></li>`).join('')
    box.hidden = false
  }
  for (const b of $$<HTMLElement>('[data-palette]', root)) b.addEventListener('click', () => void showPalette(words.join(' ')))
  const canvas = $<HTMLCanvasElement>('.nf-canvas', root)
  const art = $('.nf-art', root)
  if (canvas && art) void import('./not-found').then((m) => (stopNotFound = m.mountNotFound(canvas, art)))
}

function enhance(route: Route) {
  syncFwButtons()
  lazyPreviews(view)
  // A component address that names no component renders the 404 page instead.
  const notFound = !!$('.nf', view)
  if (route.page === 'detail' && !notFound) enhanceDetail($('.detail', view)!)
  if (route.page === 'browse') enhanceBrowse($('.browse', view)!)
  if (['installation', 'ai', 'introduction', 'philosophy', 'getting-started', 'styling', 'css-frameworks', 'animation', 'composition', 'customization', 'core-functions', 'map-functions', 'scene-functions', 'typescript', 'dates-and-times', 'server-rendering', 'themes', 'skill', 'agents', 'accessibility', 'changelog', 'compatibility', 'package-sizes', 'cli', 'dark-mode', 'sound', 'utilities', 'util', 'forms', 'guides', 'guide', 'registry', 'llms-txt', 'for', 'compare'].includes(route.page)) {
    enhanceSnippets(view)
    wireToc(view)
  }
  if (notFound) enhanceNotFound(view)
  if ($('.hero-tiles', view)) void import('./hero-picks').then((m) => { if ($('.hero-tiles', view)) stopHeroPicks ??= m.mountHeroPicks(view) })
  if (route.page === 'sound') void import('./sound-demo').then((m) => { if ($('[data-snd]', view)) stopSound ??= m.mountSoundDemo(view) })
  if (route.page === 'map-functions' || route.page === 'scene-functions') void import('./own-demos').then((m) => { if ($('[data-own]', view)) stopOwn ??= m.mountOwnDemos(view) })
  if (route.page === 'agents') void import('./agents-demo').then((m) => m.mountAgentsDemo(view, (el) => mountInto(el, 'rating-summary', fw, stageMounts)))
  if (route.page === 'getting-started') void import('./getting-started').then((m) => (stopGettingStarted = m.mountGettingStarted(view)))
  if (route.page === 'utilities' || route.page === 'util') void import('./utilities').then((m) => (stopUtilities = m.mountUtilities(view)))
  if (route.page === 'preview') {
    const root = $('.preview-page', view)!
    void mountInto($('[data-stage]', root)!, root.dataset.slug!, fw, stageMounts)
  }
}

// ---------------------------------------------------------------- routing

// The page's own stylesheet (page-css.ts). The next page's is fetched switched off, and takes over
// in the same step as the page, so nothing is ever drawn with the other's. The dev server has none.
const sheetNow = () => document.querySelector<HTMLLinkElement>('link[data-page-css]:not([media])')
const sheetUrl = (path: string) => sheetNow()?.getAttribute('href')!.replace(/[^/]+$/, `${sheetName(path)}.css`)
function fetchSheet(url: string | undefined): Promise<HTMLLinkElement | null> {
  const now = sheetNow()
  if (!now || !url || now.getAttribute('href') === url) return Promise.resolve(null)
  return new Promise((done, fail) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.media = 'not all'
    link.dataset.pageCss = now.dataset.pageCss
    link.href = url
    link.onload = () => done(link)
    link.onerror = () => { link.remove(); fail(new Error(url)) }
    now.after(link)
  })
}
const wearSheet = (next: HTMLLinkElement | null) => {
  if (!next) return
  const was = sheetNow()
  next.removeAttribute('media')
  was?.remove()
}

let turn = 0
async function render(route: Route, scroll = true) {
  shown = location.pathname + location.search
  const mine = ++turn
  // The page on screen stays until everything the next one needs is here, then they swap at once.
  const next = (async () => {
    // A framework page prints one component's usage in that framework.
    const slug = route.page === 'detail' ? route.slug : route.page === 'for' ? 'rating-summary' : ''
    const [catalog, doc] = await Promise.all([catalogue(), slug ? docOf(slug).then((d) => d ?? undefined) : undefined])
    const url = sheetUrl(location.pathname)
    // An address with no page has no stylesheet either: the 404 page's.
    const css = fetchSheet(url).catch(() => fetchSheet(url!.replace(/[^/]+$/, '404.css')))
    return Promise.all([page(catalog, route, doc), meta(catalog, route), $('.side-nav', side) ? '' : import('./sidebar').then((m) => m.sidebar(catalog, route)), css])
  })()
  // A file that is gone (the site was deployed since this page loaded): load the page itself.
  const got = await next.catch(() => null)
  if (mine !== turn) return got?.[3]?.remove() // another link was followed meanwhile
  if (!got) return location.reload()
  const [html, m, nav, css] = got
  teardown()
  document.title = m.title
  $('meta[name=description]')?.setAttribute('content', m.description)
  // The sidebar stays put between pages: re-rendering it would re-upgrade every collapsible
  // and reset its scroll, which flickers. Only the current link and its group change.
  if (!nav) syncSidebar()
  else {
    side.innerHTML = nav
    wireSidebar()
  }
  view.innerHTML = html
  view.removeAttribute('data-one-fw')
  wearSheet(css)
  view.dataset.route = location.pathname
  document.body.dataset.page = route.page
  if (scroll) view.scrollTo?.(0, 0), scrollTo(0, 0)
  enhance(route)
  // Set by a jump to a section (site.css), and by index.html when the address has one.
  document.documentElement.toggleAttribute('data-laid', !!location.hash)
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  closeMenu()
  // After moving to another page, focus starts at its content (as a fresh page load would put
  // a screen reader at the top), not on the link that was pressed.
  if (scroll) view.focus({ preventScroll: true })
}

// The main column takes focus for Skip to content and after navigating, without joining the
// Tab order.
view.tabIndex = -1

// Getting started is served cross-origin isolated (its live project needs it), which only a full
// page load can give or take away: going to it, or leaving it, loads the page.
const isolated = (path: string) => path.startsWith('/getting-started')
function navigate(url: string, push = true) {
  const u = new URL(url, location.href)
  u.pathname = scoped(u.pathname)
  const own = ownFw(u.pathname)
  if (own && own !== fw) setFw(own)
  if (isolated(u.pathname) !== self.crossOriginIsolated) return location.assign(u.href)
  if (push) history.pushState({}, '', u)
  void render(parse(u.pathname, u.search))
}

// A docs page's text starts loading when its link is pointed at, touched or focused, so it is
// usually here by the press.
const warmed = new Set<string>()
for (const type of ['pointerover', 'pointerdown', 'focusin'] as const) document.addEventListener(type, (e) => {
  const a = (e.target as Element).closest?.('a')
  if (!a || a.origin !== location.origin) return
  // The address it will lead to, for the status bar and a new tab.
  keepTo(a)
  if (a.pathname === location.pathname) return
  warm(parse(a.pathname))
  void catalogue()
  const css = sheetUrl(a.pathname)
  if (css && !warmed.has(css)) warmed.add(css), void fetch(css, { priority: 'low' } as RequestInit).catch(() => {})
}, { passive: true })

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a')
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return
  if (a.origin === location.origin) keepTo(a)
  const u = new URL(a.href, location.href)
  if (u.origin !== location.origin || u.pathname.startsWith('/preview/')) return
  if (u.pathname === location.pathname && u.hash) {
    document.documentElement.dataset.laid = ''
    return
  }
  e.preventDefault()
  navigate(u.href)
})
// Back and Forward between hashes of one page (and a plain #link, which also fires this) move
// inside the page: drawing it again would reset the example that owns the links.
addEventListener('popstate', () => {
  if (location.pathname + location.search === shown) {
    // Tabs that are links follow the address, as an app's router would make them.
    const tab = location.hash && view.querySelector<HTMLElement>(`a[role="tab"][href="${CSS.escape(location.hash)}"], [role="tab"]:has(> a[href="${CSS.escape(location.hash)}"])`)
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click()
    return
  }
  const own = ownFw(location.pathname)
  if (own && own !== fw) setFw(own)
  if (isolated(location.pathname) !== self.crossOriginIsolated) location.reload()
  else void render(parse(location.pathname, location.search), false)
})

// ---------------------------------------------------------------- sidebar: search, theme, mobile menu

let themeTimer: ReturnType<typeof setTimeout> | undefined
function wireSidebar() {
  // Search is the ⌘K palette (palette.ts), not a filter on this list.
  for (const b of $$<HTMLElement>('[data-palette]', side)) b.addEventListener('click', () => void showPalette())
  if (!/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) for (const k of $$('[data-shortcut]', side)) k.textContent = 'Ctrl K'
  const choice = document.documentElement.dataset.themeChoice ?? 'system'
  for (const c of segs(side, 'theme-choice')) c.value = choice
  onSeg(side, 'theme-choice', (v) => applyTheme(v as 'light' | 'dark' | 'system'))
  setupThemePanel(side, {
    toast,
    // WebGL scenes read the colours when they mount: re-mount once the sliders settle.
    onChange: () => {
      clearTimeout(themeTimer)
      themeTimer = setTimeout(remountPreviews, 450)
    },
  })
  wireSoundSwitch(side)
  requestAnimationFrame(() => revealCurrent(true))
}

/** Brings the current page's link into the sidebar's own scroller: centred on first load,
 *  and after that only when it is out of sight. scrollIntoView would also scroll the window
 *  (the sidebar is sticky), opening every page 40-odd pixels down. */
function revealCurrent(center: boolean) {
  const current = side.querySelector<HTMLElement>('.side-nav a[aria-current="page"]')
  let scroller = current?.parentElement
  while (scroller && scroller !== side.parentElement && !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
  if (!current || !scroller || scroller === side.parentElement) return
  const box = scroller.getBoundingClientRect()
  const r = current.getBoundingClientRect()
  if (!center && r.top >= box.top && r.bottom <= box.bottom) return
  scroller.scrollTop = r.top - box.top + scroller.scrollTop - scroller.clientHeight / 2 + current.offsetHeight / 2
}

/** Marks the link for the page now showing, and opens its group. */
function syncSidebar() {
  const here = plainPath(location.pathname)
  for (const a of $$<HTMLAnchorElement>('.side-nav a', side)) {
    const on = !a.hasAttribute('data-alias') && plainPath(new URL(a.href, location.href).pathname) === here
    if (on) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  }
  const group = side.querySelector<HTMLElement & { open: boolean }>('.side-group:has([aria-current="page"])')
  if (group && !group.open) group.open = true
  requestAnimationFrame(() => revealCurrent(false))
}

function applyTheme(choice: 'light' | 'dark' | 'system') {
  setCookie('us-theme', choice)
  document.documentElement.dataset.themeChoice = choice
  document.documentElement.dataset.theme = choice === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : choice
  for (const c of segs(side, 'theme-choice')) if (c.value !== choice) c.value = choice
  paintFavicon()
  // Pro scenes read the theme's colours when they mount: re-mount them in the new theme.
  remountPreviews()
}
// WebMCP: the site's own tools for a browser's agent (search, read, open, switch).
later(() => void Promise.all([import('./webmcp'), catalogue()]).then(([m, catalog]) => m.registerSiteTools({ catalog, navigate, framework: () => fw, setFramework: (f) => changeFw(f as Framework), setTheme: applyTheme })))
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if ((document.documentElement.dataset.themeChoice ?? 'system') === 'system') applyTheme('system')
})

// The ⌘K palette: one search over components, docs, utilities and actions. Its module (and the
// docs index it fetches) load the first time it opens.
const showPalette = async (query = '') => {
  closeMenu()
  const [{ openPalette }, catalog] = await Promise.all([import('./palette'), catalogue()])
  openPalette({ catalog, navigate, framework: () => fw, setFramework: (f) => changeFw(f as Framework), setTheme: applyTheme, toast, markdown: (slug) => pageMarkdown(slug) }, query)
}
addEventListener('keydown', (e) => {
  const typing = (e.target as Element)?.closest?.('input, textarea, select, [contenteditable="true"], .cm-editor')
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
    if (document.querySelector('dialog.cmdk[open]')) return
    e.preventDefault()
    void showPalette()
  }
})

// Small screens: the sidebar is a drawer behind the menu button, over a backdrop that closes it;
// the page behind doesn't scroll while it is open.
const menu = document.getElementById('menu-toggle')!
const backdrop = document.getElementById('side-backdrop')!
const setMenu = (open: boolean) => {
  document.body.classList.toggle('menu-open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  backdrop.hidden = !open
}
const closeMenu = () => setMenu(false)
menu.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')))
backdrop.addEventListener('click', closeMenu)
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    closeMenu()
    menu.focus()
  }
})
document.getElementById('mobile-search')?.addEventListener('click', () => void showPalette())

// ---------------------------------------------------------------- start

const first = parse(location.pathname, location.search)
if (view.dataset.route === location.pathname && view.childElementCount) {
  // Pre-rendered: keep the HTML, just bring it to life.
  wireSidebar()
  document.body.dataset.page = first.page
  enhance(first)
} else {
  void render(first, false)
}
document.body.dataset.ready = 'true'
