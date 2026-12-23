// The home hero's picker, live: the count under each framework's tile (uispace's own number
// ticker) and what a pick looks like. A wave of pixels leaves the chosen tile and crosses the
// page; the tiles and words it meets are knocked aside and spring back, the digits roll, and the
// pixels gather for a moment into the framework's logo before they go. Loaded after the page.
import { createNumberTicker } from '@uispace/core/number-ticker'
import { FW_COLORS } from './render'
import { FRAMEWORK_LABELS } from './catalog'
import { fwMark, FW_DEFS } from './icons'
import { getCounts, type Counts, type Pickable, type PickEvent } from './picks'

const still = matchMedia('(prefers-reduced-motion: reduce)')
const name = (f: string) => (f === 'web' ? 'Web Components' : FRAMEWORK_LABELS[f as keyof typeof FRAMEWORK_LABELS])

/** Draws a number ticker into `root` with the theme's own markup, keeping each place's element. */
function ticker(root: HTMLElement) {
  const t = createNumberTicker({ value: 0 })
  root.dataset.slot = 'number-ticker'
  const places = new Map<string, HTMLElement>()
  const draw = () => {
    const { chars } = t.getState()
    const keep = new Set(chars.map((c) => c.key))
    for (const [key, el] of places) if (!keep.has(key)) el.remove(), places.delete(key)
    chars.forEach((c, i) => {
      let el = places.get(c.key)
      if (!el) {
        el = document.createElement('span')
        el.dataset.slot = 'number-ticker-char'
        if (c.digit === null) el.textContent = c.char
        else {
          el.dataset.digit = ''
          el.innerHTML = `<span data-slot="number-ticker-reel">${t.getState().reel.map((n) => `<span>${n}</span>`).join('')}</span>`
        }
        places.set(c.key, el)
      }
      if (c.digit !== null) el.style.setProperty('--digit', String(c.digit))
      if (root.children[i] !== el) root.insertBefore(el, root.children[i] ?? null)
    })
  }
  t.subscribe(draw)
  draw()
  return (n: number) => t.setValue(n)
}

// ---------------------------------------------------------------- the logo, as pixels

const LOGO = 34 // cells across

type Logo = { cells: Map<number, string> }
const logos = new Map<string, Promise<Logo>>()
/** Which cells of a LOGO x LOGO grid the mark covers, and in which colour. */
const logoOf = (fw: string) => {
  let p = logos.get(fw)
  if (!p) {
    p = (async () => {
      const cells = new Map<number, string>()
      const defs = FW_DEFS.match(/<defs>[\s\S]*<\/defs>/)?.[0] ?? ''
      const img = new Image()
      img.src = `data:image/svg+xml,${encodeURIComponent(fwMark(fw).replace(/<svg([^>]*)>/, `<svg$1 width="${LOGO * 4}" height="${LOGO * 4}">${defs}`))}`
      await img.decode()
      const c = document.createElement('canvas')
      c.width = c.height = LOGO * 4
      const g = c.getContext('2d', { willReadFrequently: true })!
      g.drawImage(img, 0, 0, c.width, c.height)
      const { data } = g.getImageData(0, 0, c.width, c.height)
      for (let y = 0; y < LOGO; y++) for (let x = 0; x < LOGO; x++) {
        let r = 0, gr = 0, b = 0, a = 0
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
          const k = ((y * 4 + j) * c.width + x * 4 + i) * 4, w = data[k + 3]
          r += data[k] * w; gr += data[k + 1] * w; b += data[k + 2] * w; a += w
        }
        if (a > 255 * 16 * 0.38) cells.set(y * LOGO + x, `rgb(${(r / a) | 0},${(gr / a) | 0},${(b / a) | 0})`)
      }
      return { cells }
    })()
    logos.set(fw, p)
  }
  return p
}

// ---------------------------------------------------------------- the wave

const TRAVEL = 1150 // ms from the tile to the furthest corner
/** When the front reaches a point `d` of the way out (it leaves fast and slows). */
const arrival = (d: number) => TRAVEL * (1 - (1 - Math.min(1, d)) ** 0.62)
const spring = () => getComputedStyle(document.documentElement).getPropertyValue('--us-spring-bouncy').trim() || 'cubic-bezier(.34,1.56,.64,1)'

interface Wave { x: number; y: number; reach: number; color: string; start: number; end: number; logo: Logo | null; midX: number; midY: number }

export function mountHeroPicks(view: HTMLElement) {
  const hero = view.querySelector<HTMLElement>('.hero')!
  const tiles = new Map([...hero.querySelectorAll<HTMLElement>('.ht')].map((el) => [el.dataset.fwPick as Pickable, el]))
  const counts = new Map([...tiles].map(([f, el]) => [f, { el: el.querySelector<HTMLElement>('.ht-count')!, set: ticker(el.querySelector<HTMLElement>('.ht-n')!) }]))
  let now: Counts | null = null
  let off = false

  const show = (c: Counts | null) => {
    if (!c || off) return
    now = c
    for (const [f, { el, set }] of counts) {
      set(c[f])
      el.dataset.ready = ''
      el.querySelector('.ht-unit')!.textContent = c[f] === 1 ? 'pick' : 'picks'
      tiles.get(f)!.setAttribute('aria-label', `${name(f)}, ${c[f].toLocaleString('en')} ${c[f] === 1 ? 'pick' : 'picks'}`)
    }
  }
  const refresh = () => { if (document.visibilityState === 'visible') void getCounts().then(show) }
  refresh()
  const poll = setInterval(refresh, 30_000)

  // ---- canvas, behind the page's content
  const canvas = document.createElement('canvas')
  canvas.className = 'pick-wave'
  canvas.setAttribute('aria-hidden', 'true')
  view.prepend(canvas)
  const g = canvas.getContext('2d')!
  let waves: Wave[] = []
  let raf = 0
  let W = 0, H = 0
  let cell = 12 // px between pixels; closer on a phone, so the logo fits

  const size = () => {
    const box = view.getBoundingClientRect(), h = hero.getBoundingClientRect()
    W = view.clientWidth
    cell = W < 520 ? 9 : 12
    H = Math.ceil(h.bottom - box.top + view.scrollTop + 140)
    const dpr = Math.min(2, devicePixelRatio || 1)
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.height = `${H}px`
    }
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    return { left: box.left, top: box.top - view.scrollTop, hero: h }
  }

  // The same grain every time: a value per cell, 0 to 1.
  const grain = (x: number, y: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
    return n - Math.floor(n)
  }

  const frame = (t: number) => {
    raf = 0
    g.clearRect(0, 0, W, H)
    waves = waves.filter((w) => t < w.end)
    const cols = Math.ceil(W / cell), rows = Math.ceil(H / cell)
    waves.forEach((w, i) => {
      const front = t - w.start
      if (front < 0) return
      const next = waves[i + 1]
      const lx = Math.round(w.midX / cell - LOGO / 2), ly = Math.round(w.midY / cell - LOGO / 2)
      for (let cy = 0; cy <= rows; cy++) for (let cx = 0; cx <= cols; cx++) {
        const x = cx * cell, y = cy * cell, dx = x - w.x, dy = y - w.y
        const dist = Math.hypot(dx, dy), n = grain(cx, cy)
        const at = arrival(dist / w.reach) + n * 70
        const u = front - at
        if (u < 0) continue
        // The crest: up in 70ms, then gone over 200 to 700ms, quicker further out.
        const fall = (200 + n * n * 500) * (1 - 0.35 * Math.min(1, dist / w.reach))
        const crest = u < 70 ? u / 70 : Math.max(0, 1 - (u - 70) / fall) ** 1.8
        let s = crest * (cell - 3), a = Math.min(1, crest * 1.1), color = w.color
        // The logo: cells it covers stay lit, then let go one by one.
        const lit = w.logo && cx >= lx && cx < lx + LOGO && cy >= ly && cy < ly + LOGO ? w.logo.cells.get((cy - ly) * LOGO + cx - lx) : undefined
        if (lit) {
          const leave = u - 1150 - n * 650
          let hold = Math.min(1, u / 160) * (leave > 0 ? Math.max(0, 1 - leave / 260) : 1)
          // A newer wave sweeps it away as it passes.
          const swept = next ? t - next.start - arrival(Math.hypot(x - next.x, y - next.y) / next.reach) : 0
          if (swept > 0) hold *= Math.max(0, 1 - swept / 140)
          if (hold * cell * 0.58 > s) { s = hold * cell * 0.58; a = Math.max(a * 0.5, hold * 0.42); color = lit }
        }
        if (s < 0.4) continue
        const push = dist ? (crest * 9) / dist : 0
        g.globalAlpha = a
        g.fillStyle = color
        g.fillRect(x + dx * push - s / 2, y + dy * push - s / 2, s, s)
      }
    })
    g.globalAlpha = 1
    if (waves.length) raf = requestAnimationFrame(frame)
    else delete hero.dataset.wave
  }

  /** Knocks an element away from the tile as the front reaches it; it springs back. */
  const knock = (el: Element, from: { x: number; y: number }, reach: number, far: number, color?: string) => {
    const r = el.getBoundingClientRect()
    const dx = r.left + r.width / 2 - from.x, dy = r.top + r.height / 2 - from.y, d = Math.hypot(dx, dy) || 1
    const push = far * (1 - 0.45 * Math.min(1, d / reach)), delay = arrival(d / reach)
    const turn = (dx / d) * push * 0.28
    el.animate([{ transform: 'none' }, { transform: `translate(${(dx / d) * push}px, ${(dy / d) * push}px) rotate(${turn}deg)`, offset: 1 }], { duration: 110, delay, easing: 'cubic-bezier(.2,.8,.3,1)' })
    el.animate([{ transform: `translate(${(dx / d) * push}px, ${(dy / d) * push}px) rotate(${turn}deg)` }, { transform: 'none' }], { duration: 760, delay: delay + 110, easing: spring() })
    if (color) el.animate([{ color }, { color, offset: 0.35 }, {}], { duration: 900, delay: delay + 40, easing: 'ease-out' })
  }

  // Each logo answers in its own way.
  const MOVES: Record<string, Keyframe[]> = {
    react: [{ transform: 'rotate(0) scale(.6)' }, { transform: 'rotate(1turn) scale(1)' }],
    vue: [{ transform: 'perspective(300px) rotateY(0) scale(.6)' }, { transform: 'perspective(300px) rotateY(1turn) scale(1)' }],
    svelte: [{ transform: 'scale(.6, 1.2) rotate(-38deg)' }, { transform: 'none' }],
    solid: [{ transform: 'perspective(300px) rotateX(0) scale(.6)' }, { transform: 'perspective(300px) rotateX(1turn) scale(1)' }],
    angular: [{ transform: 'translateY(-60%) scale(.8, 1.25)' }, { transform: 'none' }],
    web: [{ transform: 'rotate(-120deg) scale(.5)' }, { transform: 'none' }],
  }

  const play = async (fw: Pickable) => {
    const tile = tiles.get(fw)
    if (!tile || still.matches) return
    // Only when the hero is in sight.
    const seen = hero.getBoundingClientRect()
    if (seen.bottom < 80 || seen.top > innerHeight) return
    const box = size()
    const r = tile.getBoundingClientRect()
    const at = { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    const x = at.x - box.left, y = at.y - box.top
    const reach = Math.hypot(Math.max(x, W - x), Math.max(y, H - y))
    const color = FW_COLORS[fw]
    const start = performance.now()
    const wave: Wave = { x, y, reach, color, start, end: start + TRAVEL + 2300, logo: null, midX: box.hero.left - box.left + box.hero.width / 2, midY: box.hero.top - box.top + box.hero.height / 2 }
    waves = [...waves.slice(-2), wave]
    hero.dataset.wave = ''
    if (!raf) raf = requestAnimationFrame(frame)
    void logoOf(fw).then((l) => (wave.logo = l), () => {})

    tile.querySelector('.ht-logo')?.animate(MOVES[fw], { duration: 1000, easing: spring() })
    for (const [f, el] of tiles) if (f !== fw) knock(el.querySelector('.ht-frame')!, at, reach, 26)
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--accent-ink').trim() || color
    for (const el of hero.querySelectorAll('.hero-w')) knock(el, at, reach, 13, ink)
    for (const el of hero.querySelectorAll('.hero-badge, .hero-lede, .hero-actions')) knock(el, at, reach, 7)
  }

  /** A small +1 that rises from a count. */
  const bump = (f: Pickable) => {
    const box = counts.get(f)!.el
    if (still.matches || !box.isConnected) return
    const el = document.createElement('span')
    el.className = 'ht-bump'
    el.setAttribute('aria-hidden', 'true')
    el.textContent = '+1'
    box.append(el)
    el.animate([{ opacity: 0, transform: 'translateY(8px) scale(.7)' }, { opacity: 1, transform: 'translateY(-1px) scale(1)', offset: 0.25 }, { opacity: 1, transform: 'translateY(-3px)', offset: 0.65 }, { opacity: 0, transform: 'translateY(-12px)' }], { duration: 1300, easing: 'ease-out' }).finished.then(() => el.remove(), () => el.remove())
  }

  const picked = (e: Event) => {
    const { fw, counts: sent } = (e as CustomEvent<PickEvent>).detail
    void play(fw)
    const before = now
    void sent.then((c) => {
      if (before && c && c[fw] > before[fw]) bump(fw)
      show(c)
    })
  }
  document.addEventListener('us:pick', picked)
  document.addEventListener('visibilitychange', refresh)
  // The marks are turned into pixels ahead of the first pick.
  const warm = setTimeout(() => { for (const f of tiles.keys()) void logoOf(f).catch(() => {}) }, 1500)

  return () => {
    off = true
    clearInterval(poll)
    clearTimeout(warm)
    cancelAnimationFrame(raf)
    document.removeEventListener('us:pick', picked)
    document.removeEventListener('visibilitychange', refresh)
    canvas.remove()
  }
}
