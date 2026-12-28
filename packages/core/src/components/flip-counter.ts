// Flip counter: any number on split-flap cards, or a countdown in days, hours, minutes and seconds. Each
// digit falls through the ones in between, several cards in the air at once when it has far to go, and a
// number that is lower than the last goes back the way it came.
import { spring, type SpringRun } from '../physics'
import { store } from '../store'

export interface FlipUnits { days?: string; hours?: string; minutes?: string; seconds?: string }
type Options = {
  value?: number
  from?: number
  to?: number
  since?: number
  offset?: number
  digits?: number
  decimals?: number
  leading?: string
  trailing?: string
  separator?: string
  duration?: number
  units?: FlipUnits
  label?: string
  onDone?: (e: { value: number }) => void
}
const LEAVES = 3
const UNITS = ['days', 'hours', 'minutes', 'seconds'] as const

/** What a countdown shows for what is left, in milliseconds. */
export function splitTime(ms: number): { days: number; hours: number; minutes: number; seconds: number } {
  const s = Math.max(0, Math.ceil(ms / 1000 - 0.001))
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }
}
/** How many cards a digit turns to get from one number to another: every one it truly passes, up to a couple of rounds. */
export function flipsFor(from: number, to: number, place: number): number {
  const unit = 10 ** place, all = Math.abs(Math.floor(to / unit + 1e-9) - Math.floor(from / unit + 1e-9))
  return all <= 20 ? all : 10 + (all % 10) + (place < 2 ? 10 : 0)
}

export function createFlipCounter(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  let sight: IntersectionObserver | undefined
  const runs = new Map<string, SpringRun>()
  const waits = new Map<string, ReturnType<typeof setTimeout>>()
  let turn = 0
  let seen = false
  let ended = false
  // Places kept while a number shrinks, so the ones that go can fold away.
  let hold = 0
  // What each cell showed when it was made. After that its cards are turned by hand, and a framework that
  // renders again has nothing to put back.
  let first = new Map<string, string>()
  const counting = () => opts.to !== undefined || opts.since !== undefined
  const up = () => opts.to === undefined && opts.since !== undefined
  const now = () => Date.now() + (opts.offset ?? 0)
  let value = counting() ? 0 : (options.from ?? options.value ?? 0)
  const round = (v: number) => Math.round(Math.abs(v) * 10 ** (opts.decimals ?? 0))
  const group = (key: string, whole: number, least: number, label = '', plain = true, less = false) => {
    const own = String(whole).padStart(Math.max(least, 1), '0').length, text = String(whole).padStart(Math.max(own, plain ? 0 : hold), '0'), n = text.length, dec = plain ? 0 : (opts.decimals ?? 0), cells: { key: string; id: string; char: string; first: string; digit: boolean; idle: boolean }[] = []
    if (less) cells.push({ key: 'minus', id: '', char: '−', first: '', digit: false, idle: false })
    ;[...text].forEach((char, i) => {
      const place = n - 1 - i
      // Named from the right, so a longer number grows on the left and the others stay themselves.
      const id = `${key}-${place}`, idle = place >= own
      if (!first.has(id)) first.set(id, seen ? '0' : char)
      cells.push({ key: `d${place}`, id, char, first: first.get(id)!, digit: true, idle })
      if (dec && place === dec) cells.push({ key: 'point', id: '', char: '.', first: '', digit: false, idle: false })
      else if (!plain && place > dec && (place - dec) % 3 === 0 && (opts.separator ?? ',')) cells.push({ key: `s${place}`, id: '', char: opts.separator ?? ',', first: '', digit: false, idle })
    })
    return { key, label, cells }
  }
  // Counting up, a second is there once it is over; counting down, until it is.
  const time = () => splitTime(up() ? Math.floor((now() - opts.since!) / 1000) * 1000 : (opts.to ?? 0) - now())
  const view = () => {
    if (counting()) {
      const t = time(), names = { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds', ...opts.units }, on = UNITS.filter((u) => u !== 'days' || t.days > 0 || opts.units?.days)
      return { groups: on.map((u) => group(u, t[u], 2, names[u])), leading: '', trailing: '', timer: true, label: opts.label ?? (up() ? 'Time so far' : 'Time left'), said: on.filter((u) => u !== 'seconds').map((u) => `${t[u]} ${names[u].toLowerCase()}`).join(', ') }
    }
    const least = Math.max(opts.digits ?? 1, (opts.decimals ?? 0) + 1), target = opts.value ?? 0
    return { groups: [group('n', round(value), least, '', false, value < 0)], leading: opts.leading ?? '', trailing: opts.trailing ?? '', timer: false, label: opts.label ?? '', said: `${opts.label ? `${opts.label}: ` : ''}${opts.leading ?? ''}${target.toLocaleString('en', { minimumFractionDigits: opts.decimals ?? 0, maximumFractionDigits: opts.decimals ?? 0 })}${opts.trailing ?? ''}` }
  }
  const s = store(view())
  const cell = (id: string) => root?.querySelector<HTMLElement>(`[data-cell="${id}"]`) ?? null
  const mod = (v: number) => String(((v % 10) + 10) % 10)
  /** One cell on its way from `a` to `b` in `steps` cards, `p` of it done: some have landed, a few are in the air. */
  const lay = (el: HTMLElement, a: number, b: number, steps: number, way: number, p: number) => {
    const air = steps > 3 ? LEAVES : 1, pos = p * (steps - 1 + air), [top, low, ...leaves] = [...el.children] as HTMLElement[]
    const card = (n: number) => mod(n >= steps ? b : a + way * n), begun = pos <= 0 ? 0 : Math.min(steps, Math.floor(pos) + 1), landed = Math.max(0, Math.min(steps, Math.floor(pos - air + 1)))
    if (!steps || p >= 1) { top.dataset.char = low.dataset.char = mod(b); for (const l of leaves) l.style.visibility = 'hidden'; return }
    top.dataset.char = card(begun)
    low.dataset.char = card(landed)
    leaves.forEach((leaf, i) => {
      // A card keeps its leaf from top to bottom: leaf i carries every third one.
      const n = [0, 1, 2].map((k) => landed + k).find((k) => k % LEAVES === i && k < begun), t = n === undefined ? 0 : (pos - n) / air
      if (n === undefined || t <= 0 || t >= 1) { leaf.style.visibility = 'hidden'; return }
      const past = t > 0.5
      Object.assign(leaf.style, { visibility: 'visible', transform: `rotateX(${(-180 * t).toFixed(1)}deg)`, zIndex: String(past ? 10 + (n % 40) : 60 - (n % 40)) })
      ;(leaf.children[0] as HTMLElement).dataset.char = card(n)
      ;(leaf.children[1] as HTMLElement).dataset.char = card(n + 1)
      leaf.style.setProperty('--shade', (past ? 1 - t : t).toFixed(2))
    })
  }
  /** Turns a cell. `back` runs the cards the other way, up instead of down. */
  const flip = (id: string, from: number, to: number, steps: number, way: number, ms: number, back = false, delay = 0) => {
    const el = cell(id)
    clearTimeout(waits.get(id))
    runs.get(id)?.stop()
    if (!el) return Promise.resolve()
    if (!steps) { lay(el, to, to, 0, 1, 1); return Promise.resolve() }
    const at = (p: number) => (back ? lay(el, to, from, steps, 1, 1 - p) : lay(el, from, to, steps, way, p))
    lay(el, from, from, 0, 1, 1)
    return new Promise<void>((ready) => {
      const go = () => {
        waits.delete(id)
        const run = spring(0, 1, 0, (t) => at(Math.min(1, Math.max(0, t))), { response: (ms * 0.6) / 1000, damping: 1, el: root })
        runs.set(id, run)
        void run.done.then(() => { if (runs.get(id) !== run) return; runs.delete(id); lay(el, to, to, 0, 1, 1); ready() })
      }
      if (delay) waits.set(id, setTimeout(go, delay)); else go()
    })
  }
  const digits = () => new Map(s.getState().groups.flatMap((g) => g.cells.filter((c) => c.digit).map((c) => [c.id, Number(c.char)] as const)))
  /** Puts every digit where it belongs, without turning. */
  const settle = () => { for (const [id, d] of digits()) { const el = cell(id); if (el && !runs.has(id) && !waits.has(id)) lay(el, d, d, 0, 1, 1) } }
  const still = () => { settle(); requestAnimationFrame(() => root && settle()) }
  const count = (to: number) => {
    const old = value, was = digits()
    if (!root || !seen) { value = root && opts.from !== undefined ? old : to; s.set(view()); if (root) still(); return }
    const [a, b] = [round(old), round(to)], back = b < a, wide = Math.max(String(a).length, String(b).length), mine = ++turn
    value = to
    hold = wide
    s.set(view())
    const start = () => {
      if (mine !== turn || !root) return
      const all = [...Array(Math.max(wide, digits().size))].map((_, place) => {
        const id = `n-${place}`, steps = flipsFor(a, b, place), long = opts.duration ?? 900
        return flip(id, was.get(id) ?? 0, Math.floor(b / 10 ** place) % 10, steps, 1, long * (steps > 9 ? 1.25 : steps > 1 ? 0.85 : 0.6), back, place * 40)
      })
      void Promise.all(all).then(() => { if (mine !== turn) return; hold = 0; first = new Map([...first].filter(([id]) => Number(id.slice(2)) < digits().size)); s.set(view()); still(); opts.onDone?.({ value: to }) })
    }
    // Some frameworks need a moment to put the new cells in the page.
    if (cell(`n-${digits().size - 1}`)) start()
    else requestAnimationFrame(start)
  }
  const tick = () => {
    clearTimeout(timer)
    if (!root || !counting()) return
    const was = digits(), left = up() ? now() - opts.since! : (opts.to ?? 0) - now()
    s.set(view())
    // A clock's cards fall whichever way the time runs.
    for (const [id, d] of digits()) { const old = was.get(id); if (old !== undefined && old !== d) void flip(id, old, d, 1, up() ? 1 : -1, 460) }
    still()
    if (!up() && left <= 0) { if (!ended) { ended = true; opts.onDone?.({ value: 0 }) } return }
    // On the second by the clock, not a second after the last one: a timer alone drifts.
    timer = setTimeout(tick, (up() ? 1000 - (((left % 1000) + 1000) % 1000) : left % 1000 || 1000) + 4)
  }
  return {
    ...s,
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      settle()
      requestAnimationFrame(() => root?.setAttribute('data-live', ''))
      sight = new IntersectionObserver((list) => {
        if (!list.at(-1)?.isIntersecting || seen) return
        seen = true
        if (!counting() && (opts.value ?? 0) !== value) count(opts.value ?? 0)
      }, { threshold: 0.3 })
      sight.observe(root)
      if (counting()) tick()
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onDone: next.onDone ?? opts.onDone } },
    setValue(v?: number) { if (v === undefined || v === opts.value) return; opts = { ...opts, value: v }; if (!counting()) count(v) },
    setFrom(from?: number) { if (from === opts.from) return; opts = { ...opts, from }; if (!seen && from !== undefined && !counting()) { value = from; s.set(view()); if (root) still() } },
    setTo(to?: number) { if (to === opts.to) return; opts = { ...opts, to }; ended = false; first = new Map(); s.set(view()); if (root) tick() },
    setSince(since?: number) { if (since === opts.since) return; opts = { ...opts, since }; first = new Map(); s.set(view()); if (root) tick() },
    setOffset(offset?: number) { opts = { ...opts, offset }; if (root && counting()) tick() },
    setDigits(d?: number) { opts = { ...opts, digits: d }; s.set(view()); if (root) still() },
    setDecimals(d?: number) { opts = { ...opts, decimals: d }; s.set(view()); if (root) still() },
    setLeading(leading?: string) { opts = { ...opts, leading }; s.set(view()) },
    setTrailing(trailing?: string) { opts = { ...opts, trailing }; s.set(view()) },
    setSeparator(separator?: string) { opts = { ...opts, separator }; s.set(view()) },
    setDuration(duration?: number) { opts = { ...opts, duration } },
    setUnits(units?: FlipUnits) { opts = { ...opts, units }; s.set(view()) },
    setLabel(label?: string) { opts = { ...opts, label }; s.set(view()) },
    destroy() { clearTimeout(timer); sight?.disconnect(); for (const w of waits.values()) clearTimeout(w); for (const r of runs.values()) r.stop(); runs.clear(); waits.clear(); turn++; hold = 0; root = undefined; seen = false },
  }
}
