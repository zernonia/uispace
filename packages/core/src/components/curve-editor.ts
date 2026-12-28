// Curve editor: draw an easing or shape a spring, watch it move, and take the CSS. A bezier has the two
// handles everyone knows; a spring has one, on its first peak: across is how long, up is how bouncy.
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { clamp } from '../physics'
import { store } from '../store'

export type Bezier = [number, number, number, number]
export type CurveMode = 'bezier' | 'spring'
export interface CurveValue { mode: CurveMode; bezier: Bezier; bounce: number; duration: number; css: string }
type Options = { mode?: CurveMode; bezier?: Bezier; bounce?: number; duration?: number; label?: string; onChange?: (e: CurveValue) => void }

const PRESETS: Record<CurveMode, { id: string; label: string; bezier?: Bezier; bounce?: number }[]> = {
  bezier: [
    { id: 'out', label: 'Ease out', bezier: [0.16, 1, 0.3, 1] },
    { id: 'in-out', label: 'Ease in out', bezier: [0.65, 0, 0.35, 1] },
    { id: 'over', label: 'Overshoot', bezier: [0.34, 1.56, 0.64, 1] },
    { id: 'wind-up', label: 'Wind up', bezier: [0.5, -0.5, 0.3, 1.3] },
    { id: 'in', label: 'Ease in', bezier: [0.7, 0, 0.84, 0] },
  ],
  spring: [
    { id: 'smooth', label: 'Smooth', bounce: 0 },
    { id: 'snappy', label: 'Snappy', bounce: 0.15 },
    { id: 'bouncy', label: 'Bouncy', bounce: 0.35 },
    { id: 'wobbly', label: 'Wobbly', bounce: 0.6 },
  ],
}

/** Where a cubic bezier easing is at a time from 0 to 1, as the browser works it out. */
export function bezierAt([x1, y1, x2, y2]: Bezier, x: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  const f = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3
  let lo = 0, hi = 1
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (f(x1, x2, mid) < x) lo = mid; else hi = mid }
  return f(y1, y2, (lo + hi) / 2)
}
/** Where a spring is at a time from 0 to 1 of its whole run. `bounce` is 0 (none) to 0.9. */
export function springAt(bounce: number, x: number): number {
  const z = clamp(1 - bounce, 0.1, 1)
  // It counts as still once what is left is under a thousandth.
  if (z >= 0.999) { const w = 9.24; return x >= 1 ? 1 : 1 - (1 + w * x) * Math.exp(-w * x) }
  const w = Math.log(1000 / Math.sqrt(1 - z * z)) / z, d = w * Math.sqrt(1 - z * z)
  return x >= 1 ? 1 : 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + ((z * w) / d) * Math.sin(d * x))
}
/** A spring as a CSS `linear()` easing, with only as many points as its shape needs. */
export function springToCss(bounce: number): string {
  const n = 160, all = Array.from({ length: n + 1 }, (_, i) => [i / n, springAt(bounce, i / n)] as const), keep = [0, n]
  // The point furthest from the line drawn so far is added, until none is far off.
  for (let round = 0; round < 60; round++) {
    let worst = 0.004, at = -1
    for (let k = 0; k + 1 < keep.length; k++) { const [a, b] = [all[keep[k]], all[keep[k + 1]]]; for (let i = keep[k] + 1; i < keep[k + 1]; i++) { const off = Math.abs(all[i][1] - (a[1] + ((b[1] - a[1]) * (all[i][0] - a[0])) / (b[0] - a[0]))); if (off > worst) { worst = off; at = i } } }
    if (at < 0) break
    keep.push(at)
    keep.sort((a, b) => a - b)
  }
  return `linear(${keep.map((i) => { const [x, y] = all[i], v = String(Number(y.toFixed(3))); return i === 0 ? '0' : i === n ? '1' : `${v} ${Number((x * 100).toFixed(1))}%` }).join(', ')})`
}

/** The graph shows from -0.35 to 1.45, so handles have room past both ends. */
const TOP = 1.45, BOTTOM = -0.35
const gy = (v: number) => ((TOP - v) / (TOP - BOTTOM)) * 100

export function createCurveEditor(options: Options) {
  let opts = options
  let mode: CurveMode = options.mode ?? 'bezier'
  let bezier: Bezier = options.bezier ?? [0.16, 1, 0.3, 1]
  let bounce = options.bounce ?? 0.35
  let duration = options.duration ?? 600
  let copied = false
  let root: HTMLElement | undefined
  let run: { cancel(): void } | undefined
  let wait: ReturnType<typeof setTimeout> | undefined
  let unsay: ReturnType<typeof setTimeout> | undefined
  let stopDrag: (() => void) | undefined
  const at = (x: number) => (mode === 'bezier' ? bezierAt(bezier, x) : springAt(bounce, x))
  const num = (v: number) => String(Number(v.toFixed(2)))
  const easing = () => (mode === 'bezier' ? `cubic-bezier(${bezier.map(num).join(', ')})` : springToCss(bounce))
  const line = (f: (x: number) => number, top = gy, n = 90) => `M${Array.from({ length: n + 1 }, (_, i) => `${((i / n) * 100).toFixed(2)} ${top(f(i / n)).toFixed(2)}`).join('L')}`
  const little = (v: number) => 20 - v * 16
  /** The top of a spring's first swing; a flat one gets its handle where it has nearly arrived. */
  const peak = () => { let best = 0.35, most = springAt(bounce, 0.35); for (let i = 1; i < 100; i++) { const v = springAt(bounce, i / 100); if (v > most + 0.0005) { most = v; best = i / 100 } else if (v < most - 0.02) break } return { x: best, y: most } }
  const same = (a: Bezier, b: Bezier) => a.every((v, i) => Math.abs(v - b[i]) < 0.006)
  const view = () => {
    const [x1, y1, x2, y2] = bezier, top = peak()
    return {
      label: opts.label ?? 'Easing', mode, spring: mode === 'spring', duration, bounce: Math.round(bounce * 100), css: easing(), copied, copyLabel: copied ? 'Copied' : 'Copy CSS',
      path: line(at), zero: gy(0), one: gy(1),
      arm1: `M0 ${gy(0)}L${x1 * 100} ${gy(y1)}`, arm2: `M100 ${gy(1)}L${x2 * 100} ${gy(y2)}`,
      ax: `${x1 * 100}%`, ay: `${gy(y1)}%`, bx: `${x2 * 100}%`, by: `${gy(y2)}%`, sx: `${top.x * 100}%`, sy: `${gy(top.y)}%`,
      aText: `${num(x1)}, ${num(y1)}`, bText: `${num(x2)}, ${num(y2)}`, sText: `${duration} milliseconds, ${Math.round(bounce * 100)}% bounce`,
      preset: PRESETS[mode].find((p) => (p.bezier ? same(p.bezier, bezier) : Math.abs(p.bounce! - bounce) < 0.006))?.id ?? '',
      presets: PRESETS[mode].map((p) => ({ id: p.id, label: p.label, path: line((x) => (p.bezier ? bezierAt(p.bezier, x) : springAt(p.bounce!, x)), little, 28).replace(/(\d[\d.]*) /g, (_, v) => `${(Number(v) * 0.24).toFixed(2)} `) })),
    }
  }
  const s = store(view())
  const value = (): CurveValue => ({ mode, bezier: [...bezier] as Bezier, bounce, duration, css: easing() })
  /** Runs the ball once, there and back. */
  const play = () => {
    if (!root) return
    run?.cancel()
    const p = { t: 0 }, el = root, still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const paint = (v: number, t: number) => { el.style.setProperty('--at', v.toFixed(4)); el.style.setProperty('--t', t.toFixed(4)) }
    if (still) { paint(1, 1); return }
    run = animate(p, { t: 1, ease: 'linear', duration, onUpdate: () => paint(at(p.t), p.t), onComplete: () => { run = undefined } })
  }
  const changed = (tell = true) => {
    s.set(view())
    if (tell) opts.onChange?.(value())
    // Once the hand rests, it shows what was made.
    clearTimeout(wait)
    wait = setTimeout(play, 260)
  }
  const graph = () => root?.querySelector<HTMLElement>('[data-slot="curve-editor-graph"]') ?? null
  const move = (which: string, x: number, y: number) => {
    const r2 = (v: number) => Math.round(v * 100) / 100
    if (which === 'a') bezier = [r2(clamp(x, 0, 1)), r2(clamp(y, BOTTOM, TOP)), bezier[2], bezier[3]]
    else if (which === 'b') bezier = [bezier[0], bezier[1], r2(clamp(x, 0, 1)), r2(clamp(y, BOTTOM, TOP))]
  }
  const onDown = (e: PointerEvent) => {
    const h = (e.target as Element).closest<HTMLElement>('[data-handle]'), g = graph()
    if (e.button || !h || !g) return
    e.preventDefault()
    h.focus({ preventScroll: true })
    const which = h.dataset.handle!, r = g.getBoundingClientRect(), from = { duration, bounce }
    run?.cancel()
    stopDrag = bindDrag(h, e, {
      onMove: (m) => {
        if (which === 's') {
          duration = Math.round(clamp(from.duration * Math.exp((m.x - e.clientX) / (r.width * 0.6)), 100, 3000) / 10) * 10
          bounce = Math.round(clamp(from.bounce - (m.y - e.clientY) / (r.height * 0.55), 0, 0.85) * 100) / 100
        } else move(which, (m.x - r.left) / r.width, TOP - ((m.y - r.top) / r.height) * (TOP - BOTTOM))
        changed()
      },
      onEnd() {},
    })
  }
  const onKey = (e: KeyboardEvent) => {
    const which = (e.target as HTMLElement).dataset?.handle
    const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] } as Record<string, number[]>)[e.key]
    if (!which || !d) return
    e.preventDefault()
    const k = e.shiftKey ? 0.1 : 0.01
    if (which === 's') { duration = clamp(duration + d[0] * (e.shiftKey ? 100 : 10), 100, 3000); bounce = Math.round(clamp(bounce + d[1] * k, 0, 0.85) * 100) / 100 }
    else if (which === 'a') move('a', bezier[0] + d[0] * k, bezier[1] + d[1] * k)
    else move('b', bezier[2] + d[0] * k, bezier[3] + d[1] * k)
    changed()
  }
  return {
    ...s,
    play,
    /** `bezier` or `spring`. */
    mode(next: string) { if (next === mode || (next !== 'bezier' && next !== 'spring')) return; mode = next; changed() },
    /** Takes a ready-made curve by its id. */
    preset(id: string) { const p = PRESETS[mode].find((x) => x.id === id); if (!p) return; if (p.bezier) bezier = [...p.bezier]; else bounce = p.bounce!; changed() },
    time(ms: number) { if (ms === duration) return; duration = clamp(Math.round(ms), 100, 3000); changed() },
    bounciness(percent: number) { const v = clamp(percent / 100, 0, 0.85); if (Math.abs(v - bounce) < 0.001) return; bounce = v; changed() },
    async copy() {
      try { await navigator.clipboard.writeText(`transition-duration: ${duration}ms;\ntransition-timing-function: ${easing()};`) } catch { return }
      copied = true
      s.set(view())
      clearTimeout(unsay)
      unsay = setTimeout(() => { copied = false; s.set(view()) }, 1600)
    },
    mount(node?: HTMLElement) {
      root = node
      if (!root) return
      root.style.setProperty('--at', '1')
      root.style.setProperty('--t', '1')
      root.addEventListener('pointerdown', onDown)
      root.addEventListener('keydown', onKey)
    },
    setOptions(next: Partial<Options>) { opts = { ...opts, onChange: next.onChange ?? opts.onChange } },
    setMode(next?: CurveMode) { if (next && next !== mode) { mode = next; changed(false) } },
    setBezier(next?: Bezier) { if (next && !same(next, bezier)) { bezier = [...next]; changed(false) } },
    setBounce(next?: number) { if (next !== undefined && next !== bounce) { bounce = clamp(next, 0, 0.85); changed(false) } },
    setDuration(next?: number) { if (next !== undefined && next !== duration) { duration = next; changed(false) } },
    setLabel(label?: string) { opts = { ...opts, label }; s.set(view()) },
    destroy() {
      run?.cancel()
      stopDrag?.()
      clearTimeout(wait)
      clearTimeout(unsay)
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('keydown', onKey)
      root = undefined
    },
  }
}
