// Box plot: the spread of each group at a glance — the box from the first to the third quartile,
// a line at the median, whiskers to the furthest points within 1.5 × the box, and anything past
// them as outlier dots. Give raw values (the quartiles are worked out) or the five numbers. The
// boxes open out from the median; pointing at a group (or the arrow keys) lists its numbers.
import { store } from '../store'
import { formatter, niceRange } from './chart-scale'
import { navigate, whenVisible, seriesColor } from './chart-kit'

export interface BoxGroup { label: string; values?: number[]; min?: number; q1?: number; median?: number; q3?: number; max?: number; color?: string }
type Options = { data: BoxGroup[]; format?: Intl.NumberFormatOptions; label?: string }

const quantile = (sorted: number[], q: number) => {
  if (!sorted.length) return 0
  const at = (sorted.length - 1) * q
  const lo = Math.floor(at)
  return sorted[lo] + (sorted[Math.min(lo + 1, sorted.length - 1)] - sorted[lo]) * (at - lo)
}

/** The five numbers and the outliers of a group, from its raw values when it has them. */
export function boxSummary(g: BoxGroup) {
  if (g.values?.length) {
    const v = [...g.values].sort((a, b) => a - b)
    const q1 = quantile(v, 0.25)
    const q3 = quantile(v, 0.75)
    const fence = (q3 - q1) * 1.5
    const inside = v.filter((x) => x >= q1 - fence && x <= q3 + fence)
    return { min: inside[0] ?? v[0], q1, median: quantile(v, 0.5), q3, max: inside.at(-1) ?? v.at(-1)!, outliers: v.filter((x) => x < q1 - fence || x > q3 + fence), n: v.length }
  }
  const median = g.median ?? 0
  return { min: g.min ?? median, q1: g.q1 ?? median, median, q3: g.q3 ?? median, max: g.max ?? median, outliers: [] as number[], n: 0 }
}

export function createBoxPlotChart(options: Options) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let label = options.label ?? ''
  let active = -1
  let grown = false
  let stops: (() => void)[] = []
  const build = () => {
    const sums = data.map(boxSummary)
    const all = sums.flatMap((x) => [x.min, x.max, ...x.outliers])
    const sc = all.length ? niceRange(Math.min(...all), Math.max(...all)) : niceRange(0, 1)
    const n = data.length || 1
    const boxes = data.map((g, i) => {
      const x = sums[i]
      const mid = sc.y(x.median)
      const at = (v: number) => `${grown ? sc.y(v) : mid}%`
      return {
        id: `${i}-${g.label}`,
        label: g.label,
        index: i,
        color: seriesColor(i, g.color),
        max: at(x.max),
        q3: at(x.q3),
        median: `${mid}%`,
        q1: at(x.q1),
        min: at(x.min),
        outliers: x.outliers.map((v, k) => ({ id: `${k}`, y: `${sc.y(v)}%` })),
        active: i === active,
        dim: active >= 0 && i !== active,
      }
    })
    const g = data[active]
    const x = sums[active]
    return {
      boxes,
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      label,
      tip: g && x
        ? {
          label: g.label,
          x: ((active + 0.5) / n) * 100,
          side: (active + 0.5) / n > 0.6 ? 'left' : 'right',
          rows: [['Max', x.max], ['Q3', x.q3], ['Median', x.median], ['Q1', x.q1], ['Min', x.min]].map(([k, v]) => ({ id: k as string, label: k as string, value: fmt(v as number) })),
          extra: [x.n ? `${x.n} values` : '', x.outliers.length ? `${x.outliers.length} outlier${x.outliers.length > 1 ? 's' : ''}` : ''].filter(Boolean).join(' · '),
        }
        : null,
      summary: `${label ? `${label}. ` : ''}${data.map((g, i) => `${g.label}: median ${fmt(sums[i].median)}, middle half ${fmt(sums[i].q1)} to ${fmt(sums[i].q3)}, range ${fmt(sums[i].min)} to ${fmt(sums[i].max)}`).join('; ')}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(navigate(el?.querySelector('[data-slot="box-plot-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive, pick: (fx) => Math.max(0, Math.min(data.length - 1, Math.floor(fx * data.length))) }))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        grown = true
        refresh()
      })))
    },
    setData(v: BoxGroup[]) {
      data = v ?? []
      active = -1
      refresh()
    },
    setLabel(v: string | undefined) {
      label = v ?? ''
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
