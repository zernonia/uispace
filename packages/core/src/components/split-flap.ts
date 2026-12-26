// Split-flap board: the departures board of an old station. Each letter falls through the ones
// before it until it finds its own, the board rippling from the left.
import { animate } from 'animejs'
import { store } from '../store'
import { tune } from '../motion'

type Options = { lines: string[]; columns?: number; speed?: number; label?: string; onSettle?: (e: object) => void }
const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:-/&!?+°'

export function createSplitFlap(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let watch: MutationObserver | undefined
  const now = new Map<string, string>() // what each flap shows
  const jobs = new Map<string, { stop: () => void }>()
  const fit = (line: string, n: number) => line.toUpperCase().padEnd(n).slice(0, n)
  const wide = () => opts.columns ?? Math.max(1, ...(opts.lines ?? []).map((l) => l.length))
  const view = () => {
    const n = wide()
    return { label: opts.label ?? 'Board', text: (opts.lines ?? []).map((l) => l.trim()).filter(Boolean).join('. '), columns: n, rows: (opts.lines ?? []).map((l, y) => ({ id: y, cells: [...fit(l, n)].map((ch, x) => ({ id: `${y}-${x}`, ch, i: x + y * 2 })) })) }
  }
  const s = store(view())
  const cell = (id: string) => root?.querySelector<HTMLElement>(`[data-cell="${id}"]`)
  const show = (c: HTMLElement, a: string, b: string, k: number) => {
    // a: the letter leaving; b: the one arriving; k: 0 to 1 through the fall.
    const [top, bottom, fall, land] = [...c.children] as HTMLElement[]
    top.dataset.ch = b
    bottom.dataset.ch = k < 1 ? a : b
    fall.dataset.ch = a
    land.dataset.ch = b
    fall.style.transform = `rotateX(${(-90 * Math.min(1, k * 2)).toFixed(1)}deg)`
    fall.style.visibility = k < 0.5 && k > 0 ? 'visible' : 'hidden'
    land.style.transform = `rotateX(${(90 - 90 * Math.max(0, k * 2 - 1)).toFixed(1)}deg)`
    land.style.visibility = k >= 0.5 && k < 1 ? 'visible' : 'hidden'
    fall.style.setProperty('--shade', (Math.min(1, k * 2) * 0.5).toFixed(2))
  }
  const still = () => tune(root).scale === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches
  let left = 0
  const turn = (id: string, want: string, delay: number) => {
    const c = cell(id)
    if (!c) return
    const from = now.get(id)
    if (from === want && !jobs.has(id)) return show(c, want, want, 1)
    jobs.get(id)?.stop()
    jobs.delete(id)
    if (from === undefined || still()) { now.set(id, want); return show(c, want, want, 1) }
    // Through the drum in order, but never more than nine letters, or long falls would drag.
    const [a, b] = [Math.max(0, DRUM.indexOf(from)), Math.max(0, DRUM.indexOf(want))]
    const all = (b - a + DRUM.length) % DRUM.length || DRUM.length
    const steps = Math.min(9, all)
    const seq = [from, ...Array.from({ length: steps - 1 }, (_, i) => DRUM[(b - (steps - 1) + i + DRUM.length * 2) % DRUM.length]), want]
    const at = { v: 0 }
    left++
    const run = animate(at, {
      v: steps,
      delay: delay * tune(root).scale,
      duration: (steps * 72 * tune(root).scale) / (opts.speed ?? 1),
      ease: 'linear',
      onUpdate: () => {
        const i = Math.min(steps - 1, Math.floor(at.v))
        const k = at.v >= steps ? 1 : at.v - i
        now.set(id, k >= 1 ? seq[i + 1] : seq[i])
        // Each leaf speeds up as it falls.
        show(c, seq[i], seq[i + 1], k * k * 0.55 + k * 0.45)
      },
      onComplete: () => { jobs.delete(id); now.set(id, want); show(c, want, want, 1); if (!--left) opts.onSettle?.({}) },
    })
    jobs.set(id, { stop: () => { run.cancel(); left-- } })
  }
  const flip = () => {
    if (!root) return
    for (const r of s.getState().rows) for (const c of r.cells) turn(c.id, DRUM.includes(c.ch) ? c.ch : ' ', c.i * 34)
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      if (!el) return
      // Blank first, so the board writes itself in.
      for (const r of s.getState().rows) for (const c of r.cells) now.set(c.id, ' ')
      const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { io.disconnect(); flip() } }, { threshold: 0.3 })
      io.observe(el)
      for (const r of s.getState().rows) for (const c of r.cells) { const n = cell(c.id); if (n) show(n, ' ', ' ', 1) }
      watch = new MutationObserver(flip)
      watch.observe(el, { childList: true, subtree: true })
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onSettle: next.onSettle ?? opts.onSettle } },
    setLines(lines: string[]) { if (lines === opts.lines) return; opts = { ...opts, lines: lines ?? [] }; s.set(view()); requestAnimationFrame(flip) },
    setColumns(columns: number | undefined) { opts = { ...opts, columns }; s.set(view()); requestAnimationFrame(flip) },
    setSpeed(speed: number | undefined) { opts = { ...opts, speed } },
    setLabel(label: string | undefined) { opts = { ...opts, label }; s.set(view()) },
    destroy() { watch?.disconnect(); jobs.forEach((j) => j.stop()) },
  }
}
