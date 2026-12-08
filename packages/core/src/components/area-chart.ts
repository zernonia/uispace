// Area chart: one or more series as soft areas, stacked or overlapping. It grows up from the
// baseline when it comes into view, new data morphs into place, legend entries hide and show
// series (the others settle around them), and a crosshair glides between points with every
// series' value.
import { store } from '../store'
import { formatter } from './chart-scale'
import { chartId, scale, tweener, legendOf, toggleSeries, navigate, whenVisible, smoothPath, seriesColor, type ChartSeries, type ChartRow } from './chart-kit'
export type { ChartSeries, ChartRow } from './chart-kit'

type Options = { series: ChartSeries[]; data: ChartRow[]; stacked?: boolean; curve?: 'smooth' | 'linear'; format?: Intl.NumberFormatOptions }

export function createAreaChart(options: Options) {
  let opts = options
  let series = options.series ?? []
  let data = options.data ?? []
  let fmt = formatter(options.format)
  const hidden = new Set<string>()
  let active = -1
  let root: HTMLElement | undefined
  let stops: (() => void)[] = []
  let started = false
  const gid = chartId('uv-area')
  // The values being drawn, flattened row by row (series inner), hidden series at zero.
  const target = () => data.flatMap((r) => series.map((s) => (hidden.has(s.id) ? 0 : r.values[s.id] ?? 0)))
  const build = (flat: number[]) => {
    const n = series.length
    const at = (row: number, si: number) => flat[row * n + si] ?? 0
    const tops = data.map((_, r) => (opts.stacked ? series.reduce((sum, _s, si) => sum + at(r, si), 0) : Math.max(0, ...series.map((_s, si) => at(r, si)))))
    // The scale follows the target, not the tween, so the axis never jitters.
    const goal = target()
    const sc = scale(data.map((_, r) => (opts.stacked ? series.reduce((sum, _s, si) => sum + (goal[r * n + si] ?? 0), 0) : Math.max(0, ...series.map((_s, si) => goal[r * n + si] ?? 0)))))
    const x = (r: number) => (data.length > 1 ? (r / (data.length - 1)) * 100 : 50)
    const base = data.map(() => 0)
    const paths = series.map((s, si) => {
      const lower = [...base]
      const upper = data.map((_, r) => (opts.stacked ? base[r] + at(r, si) : at(r, si)))
      if (opts.stacked) upper.forEach((v, r) => (base[r] = v))
      const top = upper.map((v, r) => ({ x: x(r), y: sc.y(v) }))
      const bottom = (opts.stacked ? lower : lower.map(() => sc.lo > 0 ? sc.lo : 0)).map((v, r) => ({ x: x(r), y: sc.y(v) })).reverse()
      const smooth = (opts.curve ?? 'smooth') === 'smooth'
      const line = smoothPath(top, smooth)
      const area = top.length ? `${line} L${bottom.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' L')} Z` : ''
      return { id: s.id, color: seriesColor(si, s.color), line, area, on: !hidden.has(s.id), index: si, grad: `${gid}-${si}`, fill: `url(#${gid}-${si})` }
    })
    const row = data[active]
    const tip = row
      ? {
          x: x(active),
          side: x(active) > 60 ? 'left' : 'right',
          label: row.label,
          rows: series.map((s, si) => ({ id: s.id, label: s.label, color: seriesColor(si, s.color), value: fmt(row.values[s.id] ?? 0), y: sc.y(opts.stacked ? series.slice(0, si + 1).reduce((sum, _t, k) => sum + (hidden.has(series[k].id) ? 0 : row.values[series[k].id] ?? 0), 0) : row.values[s.id] ?? 0), on: !hidden.has(s.id) })).filter((r) => r.on),
        }
      : null
    void tops
    return {
      paths,
      legend: legendOf(series, hidden),
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      labels: data.map((r, i) => ({ id: `${i}-${r.label}`, label: r.label, x: x(i), edge: i === 0 ? 'start' : i === data.length - 1 ? 'end' : '', minor: data.length > 8 && i !== data.length - 1 && (i % 2 === 1 || (i === data.length - 2 && (data.length - 1) % 2 === 1)) })),
      active,
      tip,
      summary: `${series.map((s) => s.label).join(', ')} by ${data.length} points. ${data.map((r) => `${r.label}: ${series.map((s) => `${s.label} ${fmt(r.values[s.id] ?? 0)}`).join(', ')}`).join('; ')}`,
    }
  }
  const tw = tweener((v) => s.set(build(v)), 800)
  const s = store(build(target().map(() => 0)))
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    s.set(build(tw.values.length ? tw.values : target()))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      stops.push(navigate(el?.querySelector('[data-slot="area-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive }))
      stops.push(whenVisible(el, () => {
        started = true
        tw.to(target(), { from: target().map(() => 0) })
      }))
    },
    setSeries(v: ChartSeries[]) {
      series = v ?? []
      if (started) tw.to(target())
    },
    setData(v: ChartRow[]) {
      data = v ?? []
      active = -1
      if (started) tw.to(target())
      else s.set(build(target().map(() => 0)))
    },
    setStacked(v: boolean | undefined) {
      opts = { ...opts, stacked: v }
      if (started) s.set(build(tw.values))
    },
    setCurve(v: 'smooth' | 'linear' | undefined) {
      opts = { ...opts, curve: v }
      if (started) s.set(build(tw.values))
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build(started ? tw.values : target().map(() => 0)))
    },
    toggle(id: string) {
      toggleSeries(series, hidden, id)
      if (started) tw.to(target())
      else s.set(build(target().map(() => 0)))
    },
    destroy() {
      tw.stop()
      stops.forEach((f) => f())
      stops = []
      void root
    },
  }
}
