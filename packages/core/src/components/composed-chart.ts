// Composed chart: bars, lines and areas on one axis, for a measure and its trend together
// (revenue as columns, margin as a line). Each series says how it draws. Everything grows in
// from the baseline, morphs to new data, re-flows when a series is hidden in the legend, and the
// column under the pointer (or the arrow keys) shows every value.
import { store } from '../store'
import { formatter } from './chart-scale'
import { scale, legendOf, toggleSeries, navigate, whenVisible, seriesColor, tweener, smoothPath, chartId, type ChartSeries, type ChartRow } from './chart-kit'
export type { ChartRow } from './chart-kit'

export interface ComposedSeries extends ChartSeries { kind?: 'bar' | 'line' | 'area'; dashed?: boolean }
type Options = { series: ComposedSeries[]; data: ChartRow[]; format?: Intl.NumberFormatOptions; curve?: 'smooth' | 'linear' }

export function createComposedChart(options: Options) {
  let series = options.series ?? []
  let data = options.data ?? []
  let curve = options.curve ?? 'smooth'
  let fmt = formatter(options.format)
  const hidden = new Set<string>()
  const uid = chartId('us-composed')
  let active = -1
  let stops: (() => void)[] = []
  const kind = (s: ComposedSeries) => s.kind ?? 'bar'
  const flat = () => data.flatMap((r) => series.map((s) => (hidden.has(s.id) ? 0 : r.values[s.id] ?? 0)))
  const build = (vals: number[]) => {
    const on = series.filter((s) => !hidden.has(s.id))
    const sc = scale(data.flatMap((r) => on.map((s) => r.values[s.id] ?? 0)))
    const n = data.length || 1
    const x = (i: number) => ((i + 0.5) / n) * 100
    const v = (ri: number, si: number) => vals[ri * series.length + si] ?? 0
    const bars = series.map((s, si) => ({ s, si })).filter(({ s }) => kind(s) === 'bar')
    const shownBars = bars.filter(({ s }) => !hidden.has(s.id))
    const zero = sc.y(0)
    return {
      uid,
      groups: data.map((r, ri) => ({
        id: `${ri}-${r.label}`,
        label: r.label,
        x: x(ri),
        index: ri,
        active: ri === active,
        edge: ri === 0 && n > 6 ? 'start' : ri === n - 1 && n > 6 ? 'end' : '',
        bars: bars.map(({ s, si }) => {
          const val = v(ri, si)
          const top = sc.y(Math.max(0, val))
          const bottom = sc.y(Math.min(0, val))
          return { id: s.id, color: seriesColor(si, s.color), top: `${top}%`, h: `${Math.max(0, bottom - top)}%`, on: !hidden.has(s.id), index: si }
        }),
      })),
      lines: series.map((s, si) => ({ s, si })).filter(({ s }) => kind(s) !== 'bar').map(({ s, si }) => {
        const pts = data.map((_r, ri) => ({ x: x(ri), y: sc.y(v(ri, si)) }))
        const line = smoothPath(pts, curve === 'smooth')
        return {
          id: s.id,
          color: seriesColor(si, s.color),
          grad: `${uid}-${s.id}`,
          fill: `url(#${uid}-${s.id})`,
          line,
          area: kind(s) === 'area' && pts.length ? `${line} L${pts.at(-1)!.x},${zero} L${pts[0].x},${zero} Z` : '',
          dashed: !!s.dashed,
          on: !hidden.has(s.id),
          dots: pts.map((p, ri) => ({ id: `${ri}`, x: `${p.x}%`, y: `${p.y}%`, active: ri === active })),
        }
      }),
      barCount: Math.max(1, shownBars.length),
      legend: legendOf(series, hidden).map((l, i) => ({ ...l, kind: kind(series[i]) })),
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      tip: data[active]
        ? { label: data[active].label, x: x(active), side: x(active) > 60 ? 'left' : 'right', rows: on.map((s) => ({ id: s.id, label: s.label, color: seriesColor(series.indexOf(s), s.color), value: fmt(data[active].values[s.id] ?? 0) })) }
        : null,
      summary: `${series.map((s) => `${s.label} (${kind(s)})`).join(', ')} for ${data.length} points. ${data.map((r) => `${r.label}: ${on.map((s) => `${s.label} ${fmt(r.values[s.id] ?? 0)}`).join(', ')}`).join('; ')}`,
    }
  }
  const tw = tweener((v) => s.set(build(v)), 800)
  const s = store(build(flat().map(() => 0)))
  const now = () => (tw.values.length === series.length * data.length ? tw.values : flat().map(() => 0))
  const refresh = () => s.set(build(now()))
  let seen = false
  const retarget = () => (seen ? tw.to(flat()) : refresh())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(navigate(el?.querySelector('[data-slot="composed-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive, pick: (fx) => Math.max(0, Math.min(data.length - 1, Math.floor(fx * data.length))) }))
      stops.push(whenVisible(el, () => {
        seen = true
        tw.to(flat())
      }))
    },
    setSeries(v: ComposedSeries[]) {
      series = v ?? []
      retarget()
    },
    setData(v: ChartRow[]) {
      data = v ?? []
      active = -1
      retarget()
    },
    setCurve(v: 'smooth' | 'linear' | undefined) {
      curve = v ?? 'smooth'
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    toggle(id: string) {
      toggleSeries(series, hidden, id)
      retarget()
    },
    destroy() {
      tw.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
