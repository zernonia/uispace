// Radar chart: each series is a shape over the same axes. Shapes grow out from the centre as
// the chart comes into view and morph when the data changes; the legend hides and shows
// series, and pointing at an axis (or arrowing round them) shows every series' value on it.
import { store } from '../store'
import { formatter, niceMax } from './chart-scale'
import { tweener, legendOf, toggleSeries, navigate, whenVisible, seriesColor, type ChartSeries, type ChartRow } from './chart-kit'
export type { ChartSeries, ChartRow } from './chart-kit'

type Options = { series: ChartSeries[]; data: ChartRow[]; max?: number; format?: Intl.NumberFormatOptions }
const R = 80

export function createRadarChart(options: Options) {
  let opts = options
  let series = options.series ?? []
  let data = options.data ?? []
  let fmt = formatter(options.format)
  const hidden = new Set<string>()
  let active = -1
  let started = false
  let stops: (() => void)[] = []
  const angle = (i: number) => (Math.PI * 2 * i) / Math.max(data.length, 1) - Math.PI / 2
  const pt = (i: number, r: number) => ({ x: 100 + Math.cos(angle(i)) * r, y: 100 + Math.sin(angle(i)) * r })
  const target = () => series.flatMap((s) => data.map((row) => (hidden.has(s.id) ? 0 : row.values[s.id] ?? 0)))
  const build = (flat: number[]) => {
    const max = opts.max ?? niceMax(Math.max(1, ...series.flatMap((s) => data.map((r) => r.values[s.id] ?? 0))))
    const n = data.length
    const rings = [0.25, 0.5, 0.75, 1].map((f) => ({ id: String(f), points: data.map((_, i) => pt(i, R * f)).map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '), label: fmt(max * f) }))
    return {
      rings,
      spokes: data.map((_, i) => ({ id: String(i), x2: pt(i, R).x.toFixed(1), y2: pt(i, R).y.toFixed(1) })),
      shapes: series.map((s, si) => {
        const pts = data.map((_, i) => pt(i, (Math.max(0, flat[si * n + i] ?? 0) / max) * R))
        return { id: s.id, color: seriesColor(si, s.color), points: pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '), on: !hidden.has(s.id), dots: pts.map((p, i) => ({ id: String(i), cx: p.x.toFixed(1), cy: p.y.toFixed(1), active: i === active })) }
      }),
      axes: data.map((r, i) => {
        const p = pt(i, R + 14)
        return { id: `${i}-${r.label}`, label: r.label, x: `${p.x / 2}%`, y: `${p.y / 2}%`, active: i === active, align: Math.abs(p.x - 100) < 4 ? 'middle' : p.x > 100 ? 'start' : 'end' }
      }),
      legend: legendOf(series, hidden),
      tip: data[active] ? { label: data[active].label, rows: series.filter((s) => !hidden.has(s.id)).map((s) => ({ id: s.id, label: s.label, color: seriesColor(series.indexOf(s), s.color), value: fmt(data[active].values[s.id] ?? 0) })) } : null,
      summary: `${series.map((s) => s.label).join(', ')} across ${data.map((r) => r.label).join(', ')}. ${series.map((s) => `${s.label}: ${data.map((r) => `${r.label} ${fmt(r.values[s.id] ?? 0)}`).join(', ')}`).join('; ')}`,
    }
  }
  const tw = tweener((v) => s.set(build(v)), 900)
  const s = store(build(target().map(() => 0)))
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    s.set(build(started ? tw.values : target().map(() => 0)))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector<HTMLElement>('[data-slot="radar-chart-plot"]')
      stops.push(navigate(plot, {
        count: () => data.length,
        active: () => active,
        set: setActive,
        // The axis nearest the pointer's angle from the centre.
        pick: (fx, fy) => {
          const a = Math.atan2(fy - 0.5, fx - 0.5) + Math.PI / 2
          const step = (Math.PI * 2) / Math.max(data.length, 1)
          return ((Math.round(((a + Math.PI * 2) % (Math.PI * 2)) / step) % data.length) + data.length) % data.length
        },
      }))
      stops.push(whenVisible(el, () => {
        started = true
        tw.to(target(), { from: target().map(() => 0) })
      }))
    },
    setSeries(v: ChartSeries[]) {
      series = v ?? []
      if (started) tw.to(target())
      else s.set(build(target().map(() => 0)))
    },
    setData(v: ChartRow[]) {
      data = v ?? []
      active = -1
      if (started) tw.to(target())
      else s.set(build(target().map(() => 0)))
    },
    setMax(v: number | undefined) {
      opts = { ...opts, max: v }
      s.set(build(started ? tw.values : target().map(() => 0)))
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build(started ? tw.values : target().map(() => 0)))
    },
    toggle(id: string) {
      toggleSeries(series, hidden, id)
      if (started) tw.to(target())
    },
    destroy() {
      tw.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
