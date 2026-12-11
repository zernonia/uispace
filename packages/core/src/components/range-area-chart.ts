// Range area chart: a band from each point's low to its high (daily temperatures, a forecast's
// confidence, a price's spread), with an optional line through the typical value. The band opens
// out from its middle when the chart comes into view and morphs to new data. Pointing anywhere
// (or the arrow keys) marks the point with its range and value.
import { store } from '../store'
import { formatter, niceRange } from './chart-scale'
import { navigate, whenVisible, tweener, smoothPath, chartId } from './chart-kit'

export interface RangePoint { label: string; low: number; high: number; value?: number }
type Options = { data: RangePoint[]; format?: Intl.NumberFormatOptions; curve?: 'smooth' | 'linear'; label?: string }

export function createRangeAreaChart(options: Options) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let curve = options.curve ?? 'smooth'
  let label = options.label ?? 'Value'
  let active = -1
  let open = 0
  let stops: (() => void)[] = []
  const uid = chartId('uv-range')
  const flat = () => data.flatMap((d) => [d.low, d.high, d.value ?? (d.low + d.high) / 2])
  const build = (vals: number[]) => {
    const all = data.flatMap((d) => [d.low, d.high])
    const sc = all.length ? niceRange(Math.min(...all), Math.max(...all)) : niceRange(0, 1)
    const n = data.length
    const x = (i: number) => (n > 1 ? (i / (n - 1)) * 100 : 50)
    const get = (i: number, k: number) => vals[i * 3 + k] ?? 0
    const mid = (i: number) => (get(i, 0) + get(i, 1)) / 2
    const lo = (i: number) => sc.y(mid(i) + (get(i, 0) - mid(i)) * open)
    const hi = (i: number) => sc.y(mid(i) + (get(i, 1) - mid(i)) * open)
    const top = data.map((_d, i) => ({ x: x(i), y: hi(i) }))
    const bottom = data.map((_d, i) => ({ x: x(i), y: lo(i) })).reverse()
    const smooth = curve === 'smooth'
    const upper = smoothPath(top, smooth)
    const lower = smoothPath(bottom, smooth)
    const hasValue = data.some((d) => d.value != null)
    const d = data[active]
    return {
      uid,
      band: n ? `${upper} L${lower.slice(1)} Z` : '',
      upper,
      lower,
      line: hasValue ? smoothPath(data.map((_d, i) => ({ x: x(i), y: sc.y(get(i, 2)) })), smooth) : '',
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      labels: data.map((p, i) => ({ id: `${i}-${p.label}`, label: p.label, x: x(i), edge: i === 0 ? 'start' : i === n - 1 ? 'end' : '', minor: n > 8 && i !== n - 1 && (i % 2 === 1 || i === n - 2) })),
      tip: d
        ? { label: d.label, x: x(active), side: x(active) > 60 ? 'left' : 'right', hi: `${sc.y(d.high)}%`, lo: `${sc.y(d.low)}%`, mid: d.value != null ? `${sc.y(d.value)}%` : '', range: `${fmt(d.low)} – ${fmt(d.high)}`, value: d.value != null ? fmt(d.value) : '', name: label }
        : null,
      summary: `${data.length} points. ${data.map((p) => `${p.label}: ${fmt(p.low)} to ${fmt(p.high)}${p.value != null ? `, ${label} ${fmt(p.value)}` : ''}`).join('; ')}`,
    }
  }
  const tw = tweener((v) => s.set(build(v)), 800)
  const opener = tweener(([v]) => {
    open = v
    s.set(build(tw.values.length ? tw.values : flat()))
  }, 1000)
  const s = store(build(flat()))
  const refresh = () => s.set(build(tw.values.length === data.length * 3 ? tw.values : flat()))
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(navigate(el?.querySelector('[data-slot="range-area-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive }))
      stops.push(whenVisible(el, () => {
        tw.to(flat(), { instant: true })
        opener.to([1], { from: [0] })
      }))
    },
    setData(v: RangePoint[]) {
      const same = (v ?? []).length === data.length
      data = v ?? []
      active = -1
      if (open) tw.to(flat(), same ? {} : { instant: true })
      else refresh()
    },
    setCurve(v: 'smooth' | 'linear' | undefined) {
      curve = v ?? 'smooth'
      refresh()
    },
    setLabel(v: string | undefined) {
      label = v ?? 'Value'
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    destroy() {
      tw.stop()
      opener.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
