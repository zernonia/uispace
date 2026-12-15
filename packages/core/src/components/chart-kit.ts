// Shared by the charts: series colours, value tweening (so new data morphs into place and
// charts grow from the baseline on first view), legends that hide and show series, and
// pointer and keyboard navigation over a plot.
import { animate } from 'animejs'
import { niceMax } from './chart-scale'

export interface ChartSeries { id: string; label: string; color?: string }
export interface ChartRow { label: string; values: Record<string, number> }

export const seriesColor = (i: number, color?: string) => color ?? `var(--us-chart-${(i % 6) + 1})`
export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** A "nice" scale from 0 (or a negative minimum) to a rounded maximum, with evenly spaced ticks. */
export function scale(values: number[], n = 4) {
  const max = niceMax(Math.max(0, ...values))
  const min = Math.min(0, ...values)
  const lo = min < 0 ? -niceMax(-min) : 0
  const span = max - lo || 1
  return { lo, hi: max, span, ticks: Array.from({ length: n + 1 }, (_, i) => max - (span / n) * i), y: (v: number) => 100 - ((v - lo) / span) * 100 }
}

/**
 * Tweens a list of numbers to new targets and calls `frame` with the in-between values.
 * Lists of a different length start from zero, so new items grow in.
 */
export function tweener(frame: (values: number[]) => void, duration = 700) {
  let current: number[] = []
  let anim: { pause(): unknown } | undefined
  return {
    get values() {
      return current
    },
    to(target: number[], opts: { from?: number[]; instant?: boolean; delay?: number } = {}) {
      anim?.pause()
      const from = opts.from ?? (current.length === target.length ? current : target.map(() => 0))
      if (opts.instant || reducedMotion()) {
        current = [...target]
        frame(current)
        return
      }
      const t = { p: 0 }
      const start = [...from]
      anim = animate(t, {
        p: 1,
        duration,
        delay: opts.delay ?? 0,
        ease: 'outExpo',
        onUpdate: () => {
          current = target.map((v, i) => (start[i] ?? 0) + (v - (start[i] ?? 0)) * t.p)
          frame(current)
        },
      })
    },
    stop() {
      anim?.pause()
    },
  }
}

/** Legend entries for the series, each a toggle. At least one series always stays on. */
export function legendOf(series: ChartSeries[], hidden: Set<string>) {
  return series.map((s, i) => ({ id: s.id, label: s.label, color: seriesColor(i, s.color), on: !hidden.has(s.id) }))
}
export function toggleSeries(series: ChartSeries[], hidden: Set<string>, id: string) {
  if (hidden.has(id)) hidden.delete(id)
  else if (series.filter((s) => !hidden.has(s.id)).length > 1) hidden.add(id)
}

/**
 * Pointer and keyboard over a plot: `pick(fraction)` maps the pointer's x (0–1 across the plot)
 * to an index; arrows step, Home and End jump, Escape clears. Returns a cleanup.
 */
export function navigate(plot: HTMLElement | null | undefined, opts: { count: () => number; active: () => number; set: (i: number) => void; pick?: (fx: number, fy: number) => number; vertical?: boolean }) {
  if (!plot) return () => {}
  const move = (e: PointerEvent) => {
    const r = plot.getBoundingClientRect()
    const fx = (e.clientX - r.left) / r.width
    const fy = (e.clientY - r.top) / r.height
    const n = opts.count()
    opts.set(opts.pick ? opts.pick(fx, fy) : Math.max(0, Math.min(n - 1, Math.round(fx * (n - 1)))))
  }
  const leave = () => opts.set(-1)
  const key = (e: KeyboardEvent) => {
    const n = opts.count()
    const a = opts.active()
    const next = opts.vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight', 'ArrowDown']
    const prev = opts.vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft', 'ArrowUp']
    if (next.includes(e.key)) opts.set(Math.min(n - 1, a + 1))
    else if (prev.includes(e.key)) opts.set(a < 0 ? n - 1 : Math.max(0, a - 1))
    else if (e.key === 'Home') opts.set(0)
    else if (e.key === 'End') opts.set(n - 1)
    else if (e.key === 'Escape') opts.set(-1)
    else return
    e.preventDefault()
  }
  plot.addEventListener('pointermove', move)
  plot.addEventListener('pointerleave', leave)
  plot.addEventListener('keydown', key)
  plot.addEventListener('blur', leave)
  const quiet = speakTips(plot)
  return () => {
    plot.removeEventListener('pointermove', move)
    plot.removeEventListener('pointerleave', leave)
    plot.removeEventListener('keydown', key)
    plot.removeEventListener('blur', leave)
    quiet()
  }
}

/** Runs `fn` once when `el` first scrolls into view (at once where there is no observer). */
export function whenVisible(el: Element | undefined, fn: () => void) {
  if (!el || typeof IntersectionObserver === 'undefined') {
    fn()
    return () => {}
  }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect()
      fn()
    }
  }, { threshold: 0.2 })
  io.observe(el)
  return () => io.disconnect()
}

/** A smooth path through points (a gentle cubic between each pair). */
export function smoothPath(pts: { x: number; y: number }[], smooth = true) {
  return pts.reduce((d, p, i) => {
    if (!i) return `M${p.x.toFixed(2)},${p.y.toFixed(2)}`
    if (!smooth) return `${d} L${p.x.toFixed(2)},${p.y.toFixed(2)}`
    const a = pts[i - 1]
    const c = (p.x - a.x) / 2.5
    return `${d} C${(a.x + c).toFixed(2)},${a.y.toFixed(2)} ${(p.x - c).toFixed(2)},${p.y.toFixed(2)} ${p.x.toFixed(2)},${p.y.toFixed(2)}`
  }, '')
}

let ids = 0
/** A page-unique id, for SVG gradients that each chart instance defines for itself. */
export const chartId = (prefix = 'us-chart') => `${prefix}-${(++ids).toString(36)}`

/**
 * Says what a keyboard step lands on. A plot is a chart (role="application") that arrows walk
 * point by point; the tooltip shows the point, and this reads the same text into a polite live
 * region (made on first use, visually hidden) after each key, so a screen reader hears it too.
 * Only a change is spoken. Returns a cleanup.
 */
export function speakTips(plot: HTMLElement | null | undefined) {
  if (!plot) return () => {}
  let live: HTMLElement | null = null
  let said = ''
  let frame = 0
  const speak = () => {
    cancelAnimationFrame(frame)
    // Two frames: the framework draws the new tooltip first.
    frame = requestAnimationFrame(() => (frame = requestAnimationFrame(() => {
      const tip = plot.querySelector<HTMLElement>('[data-slot$="-tip"]') ?? plot.parentElement?.querySelector<HTMLElement>('[data-slot$="-tip"]')
      const text = (tip?.textContent ?? '').replace(/\s+/g, ' ').trim()
      if (text === said) return
      said = text
      if (!live) {
        live = document.createElement('span')
        live.setAttribute('data-slot', 'sr-only')
        live.setAttribute('aria-live', 'polite')
        plot.append(live)
      }
      live.textContent = text
    })))
  }
  plot.addEventListener('keydown', speak)
  return () => {
    plot.removeEventListener('keydown', speak)
    cancelAnimationFrame(frame)
    live?.remove()
  }
}

