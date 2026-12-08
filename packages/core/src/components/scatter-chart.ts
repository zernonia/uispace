// Scatter chart: points for one or more series on two value axes. Points pop in one after
// another, glide to new positions when the data changes, fade out when their series is
// hidden in the legend, and the point nearest the pointer (or chosen with the arrow keys)
// shows its values.
import { store } from '../store'
import { formatter } from './chart-scale'
import { scale, legendOf, toggleSeries, navigate, whenVisible, seriesColor, type ChartSeries } from './chart-kit'
export type { ChartSeries } from './chart-kit'

export interface ScatterPoint { id: string; series: string; x: number; y: number; size?: number; label?: string }
type Options = { series: ChartSeries[]; points: ScatterPoint[]; xLabel?: string; yLabel?: string; format?: Intl.NumberFormatOptions }

export function createScatterChart(options: Options) {
  let opts = options
  let series = options.series ?? []
  let points = options.points ?? []
  let fmt = formatter(options.format)
  const hidden = new Set<string>()
  let active = -1
  let shown = false
  let stops: (() => void)[] = []
  // Points in order of x, so the arrow keys move left to right.
  const ordered = () => points.filter((p) => !hidden.has(p.series)).sort((a, b) => a.x - b.x || a.y - b.y)
  const scales = () => {
    const xs = scale(points.map((p) => p.x))
    const ys = scale(points.map((p) => p.y))
    return { xs, ys, X: (v: number) => 100 - xs.y(v) }
  }
  const build = () => {
    const { xs, ys, X } = scales()
    const order = ordered()
    const sizes = points.map((p) => p.size ?? 1)
    const big = Math.max(1, ...sizes)
    const hit = order[active]
    return {
      dots: points.map((p, i) => {
        const si = series.findIndex((s) => s.id === p.series)
        return { id: p.id, x: `${X(p.x).toFixed(2)}%`, y: `${ys.y(p.y).toFixed(2)}%`, s: `${(8 + ((p.size ?? 1) / big) * 16).toFixed(1)}px`, color: seriesColor(Math.max(0, si), series[si]?.color), on: shown && !hidden.has(p.series), active: hit?.id === p.id, index: i }
      }),
      legend: legendOf(series, hidden),
      yTicks: ys.ticks.map((t) => ({ id: `y${t}`, label: fmt(t), at: ys.y(t) })),
      xTicks: xs.ticks.map((t) => ({ id: `x${t}`, label: fmt(t), at: X(t) })),
      xLabel: opts.xLabel ?? '',
      yLabel: opts.yLabel ?? '',
      tip: hit ? { label: hit.label ?? series.find((s) => s.id === hit.series)?.label ?? '', x: `${X(hit.x).toFixed(2)}%`, y: `${ys.y(hit.y).toFixed(2)}%`, side: X(hit.x) > 60 ? 'left' : 'right', xText: `${opts.xLabel || 'x'} ${fmt(hit.x)}`, yText: `${opts.yLabel || 'y'} ${fmt(hit.y)}` } : null,
      summary: `${points.length} points in ${series.map((s) => s.label).join(', ')}${opts.xLabel ? `, ${opts.xLabel} against ${opts.yLabel}` : ''}. Use the arrow keys to read each point.`,
    }
  }
  const s = store(build())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    s.set(build())
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector<HTMLElement>('[data-slot="scatter-chart-plot"]')
      stops.push(navigate(plot, {
        count: () => ordered().length,
        active: () => active,
        set: setActive,
        // The point nearest the pointer, if it is close.
        pick: (fx, fy) => {
          const { ys, X } = scales()
          let best = -1
          let dist = 0.06
          ordered().forEach((p, i) => {
            const d = Math.hypot(X(p.x) / 100 - fx, ys.y(p.y) / 100 - fy)
            if (d < dist) {
              dist = d
              best = i
            }
          })
          return best
        },
      }))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        shown = true
        s.set(build())
      })))
    },
    setSeries(v: ChartSeries[]) {
      series = v ?? []
      s.set(build())
    },
    setPoints(v: ScatterPoint[]) {
      points = v ?? []
      active = -1
      s.set(build())
    },
    setXLabel(v: string | undefined) {
      opts = { ...opts, xLabel: v }
      s.set(build())
    },
    setYLabel(v: string | undefined) {
      opts = { ...opts, yLabel: v }
      s.set(build())
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build())
    },
    toggle(id: string) {
      toggleSeries(series, hidden, id)
      active = -1
      s.set(build())
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
