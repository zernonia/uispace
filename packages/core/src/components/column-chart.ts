// Column chart for several series: grouped side by side or stacked. Columns grow from the
// baseline in turn, spring to new values when the data changes, hiding a series in the
// legend lets the rest re-flow, and the group under the pointer (or the arrow keys) shows a
// tooltip with each value.
import { store } from '../store'
import { formatter } from './chart-scale'
import { scale, legendOf, toggleSeries, navigate, whenVisible, seriesColor, type ChartSeries, type ChartRow } from './chart-kit'
export type { ChartSeries, ChartRow } from './chart-kit'

type Options = { series: ChartSeries[]; data: ChartRow[]; stacked?: boolean; format?: Intl.NumberFormatOptions }

export function createColumnChart(options: Options) {
  let opts = options
  let series = options.series ?? []
  let data = options.data ?? []
  let fmt = formatter(options.format)
  const hidden = new Set<string>()
  let active = -1
  let grown = false
  let stops: (() => void)[] = []
  const build = () => {
    const on = series.filter((s) => !hidden.has(s.id))
    const sc = scale(data.map((r) => (opts.stacked ? on.reduce((sum, s) => sum + Math.max(0, r.values[s.id] ?? 0), 0) : Math.max(0, ...on.map((s) => r.values[s.id] ?? 0)))))
    const pct = (v: number) => ((Math.max(0, v) - 0) / sc.span) * 100
    return {
      groups: data.map((r, gi) => {
        let base = 0
        return {
          id: `${gi}-${r.label}`,
          label: r.label,
          index: gi,
          active: gi === active,
          dim: active >= 0 && gi !== active,
          bars: series.map((s, si) => {
            const off = hidden.has(s.id)
            const h = grown && !off ? pct(r.values[s.id] ?? 0) : 0
            const bar = { id: s.id, color: seriesColor(si, s.color), h: `${h}%`, b: `${opts.stacked ? base : 0}%`, on: !off, index: si }
            if (opts.stacked && !off) base += h
            return bar
          }),
        }
      }),
      legend: legendOf(series, hidden),
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      tip: data[active]
        ? { label: data[active].label, x: data.length ? ((active + 0.5) / data.length) * 100 : 50, side: (active + 0.5) / data.length > 0.6 ? 'left' : 'right', rows: on.map((s) => ({ id: s.id, label: s.label, color: seriesColor(series.indexOf(s), s.color), value: fmt(data[active].values[s.id] ?? 0) })) }
        : null,
      count: on.length,
      summary: `${series.map((s) => s.label).join(', ')} for ${data.length} groups. ${data.map((r) => `${r.label}: ${on.map((s) => `${s.label} ${fmt(r.values[s.id] ?? 0)}`).join(', ')}`).join('; ')}`,
    }
  }
  const s = store({ ...build(), stacked: !!options.stacked })
  const refresh = () => s.set({ ...build(), stacked: !!opts.stacked })
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(navigate(el?.querySelector('[data-slot="column-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive, pick: (fx) => Math.max(0, Math.min(data.length - 1, Math.floor(fx * data.length))) }))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        grown = true
        refresh()
      })))
    },
    setSeries(v: ChartSeries[]) {
      series = v ?? []
      refresh()
    },
    setData(v: ChartRow[]) {
      data = v ?? []
      active = -1
      refresh()
    },
    setStacked(v: boolean | undefined) {
      opts = { ...opts, stacked: v }
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    toggle(id: string) {
      toggleSeries(series, hidden, id)
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
