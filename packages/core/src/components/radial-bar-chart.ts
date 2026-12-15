// Radial bars: each value is an arc on its own ring, sweeping round when the chart comes into
// view and easing to new values. Pointing at a ring or its legend entry lifts it and shows
// its value in the middle.
import { store } from '../store'
import { formatter } from './chart-scale'
import { tweener, whenVisible, seriesColor } from './chart-kit'

export interface RadialDatum { label: string; value: number; max?: number; color?: string }
type Options = { data: RadialDatum[]; max?: number; label?: string; format?: Intl.NumberFormatOptions }
const SWEEP = 0.75 // three quarters of a turn

export function createRadialBarChart(options: Options) {
  let opts = options
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let active: string | null = null
  let started = false
  let stops: (() => void)[] = []
  const maxOf = (d: RadialDatum) => d.max ?? opts.max ?? Math.max(1, ...data.map((x) => x.value))
  const build = (shown: number[]) => {
    const n = data.length || 1
    // The rings take at most 44 of the 88 units of radius, so the middle keeps room for its number.
    const gap = 4
    const width = Math.max(4, Math.min(12, (44 - gap * (n - 1)) / n))
    const rings = data.map((d, i) => {
      const r = 88 - i * (width + gap) - width / 2
      const c = 2 * Math.PI * r
      const track = c * SWEEP
      const f = Math.max(0, Math.min(1, (shown[i] ?? 0) / maxOf(d)))
      return { id: d.label, label: d.label, r: r.toFixed(2), width: width.toFixed(2), track: `${track.toFixed(2)} ${c.toFixed(2)}`, dash: `${(track * f).toFixed(2)} ${c.toFixed(2)}`, color: seriesColor(i, d.color), value: fmt(d.value), share: `${Math.round((d.value / maxOf(d)) * 100)}%`, active: active === d.label, dim: active !== null && active !== d.label, index: i }
    })
    const hit = rings.find((r) => r.active)
    // Rings with their own maxima are shares: the middle shows the average share.
    const shares = data.every((d) => d.max !== undefined || opts.max !== undefined)
    const total = shares ? `${Math.round((data.reduce((n2, d) => n2 + d.value / maxOf(d), 0) / (data.length || 1)) * 100)}%` : fmt(data.reduce((n2, d) => n2 + d.value, 0))
    return { rings, center: hit ? hit.share : total, caption: hit ? hit.label : opts.label ?? 'Total', summary: data.map((d) => `${d.label} ${fmt(d.value)} of ${fmt(maxOf(d))}`).join(', ') }
  }
  const tw = tweener((v) => s.set(build(v)), 1100)
  const s = store(build(data.map(() => 0)))
  const values = () => data.map((d) => d.value)
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(whenVisible(el, () => {
        started = true
        tw.to(values(), { from: data.map(() => 0) })
      }))
    },
    setData(v: RadialDatum[]) {
      data = v ?? []
      if (started) tw.to(values())
      else s.set(build(data.map(() => 0)))
    },
    setMax(v: number | undefined) {
      opts = { ...opts, max: v }
      s.set(build(started ? tw.values : data.map(() => 0)))
    },
    setLabel(v: string | undefined) {
      opts = { ...opts, label: v }
      s.set(build(started ? tw.values : data.map(() => 0)))
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build(started ? tw.values : data.map(() => 0)))
    },
    highlight(label: string | null) {
      active = label
      s.set(build(started ? tw.values : data.map(() => 0)))
    },
    destroy() {
      tw.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
