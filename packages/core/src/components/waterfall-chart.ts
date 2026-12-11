// Waterfall: how a starting figure becomes the final one, step by step. Each change floats from
// the running total, rises in green or drops in red, and a thin connector carries the level to
// the next. Totals stand on the baseline. The steps drop into place one after another; pointing
// at a step (or the arrow keys) shows the change and the running total.
import { store } from '../store'
import { formatter } from './chart-scale'
import { scale, navigate, whenVisible } from './chart-kit'

/** A change (`value`, up or down); or, with `total`, a bar for the running total so far (or, with a `value` too, a new level to start from). */
export interface WaterfallStep { label: string; value?: number; total?: boolean }
type Options = { data: WaterfallStep[]; format?: Intl.NumberFormatOptions }

export function createWaterfallChart(options: Options) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let active = -1
  let grown = false
  let stops: (() => void)[] = []
  const sign = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '±')
  const build = () => {
    let run = 0
    const spans = data.map((d) => {
      if (d.total) {
        run = d.value ?? run
        return { from: 0, to: run, kind: 'total' as const, run }
      }
      const v = d.value ?? 0
      const from = run
      run += v
      return { from, to: run, kind: v >= 0 ? ('up' as const) : ('down' as const), run }
    })
    const sc = scale(spans.flatMap((s) => [s.from, s.to]))
    const n = data.length || 1
    const steps = data.map((d, i) => {
      const sp = spans[i]
      const hi = Math.max(sp.from, sp.to)
      const lo = Math.min(sp.from, sp.to)
      const top = sc.y(hi)
      const h = sc.y(lo) - top
      const start = sp.kind === 'down' ? top : top + h // where the bar grows from
      return {
        id: `${i}-${d.label}`,
        label: d.label,
        kind: sp.kind,
        index: i,
        top: `${grown ? top : start}%`,
        h: `${grown ? Math.max(h, 0.6) : 0}%`,
        value: sp.kind === 'total' ? fmt(sp.to) : `${sign(d.value ?? 0)}${fmt(Math.abs(d.value ?? 0))}`,
        // The connector to the next step, at this step's end level.
        link: i < data.length - 1 ? `${sc.y(sp.run)}%` : '',
        active: i === active,
        dim: active >= 0 && i !== active,
      }
    })
    const hit = active >= 0 ? data[active] : undefined
    const sp = spans[active]
    return {
      steps,
      shown: grown,
      count: n,
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      zero: `${sc.y(0)}%`,
      tip: hit && sp
        ? { label: hit.label, x: ((active + 0.5) / n) * 100, side: (active + 0.5) / n > 0.6 ? 'left' : 'right', kind: sp.kind, change: sp.kind === 'total' ? 'Total' : `${sign(hit.value ?? 0)}${fmt(Math.abs(hit.value ?? 0))}`, total: fmt(sp.run) }
        : null,
      summary: data.map((d, i) => (spans[i].kind === 'total' ? `${d.label} ${fmt(spans[i].to)}` : `${d.label} ${sign(d.value ?? 0)}${fmt(Math.abs(d.value ?? 0))}`)).join(', '),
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
      stops.push(navigate(el?.querySelector('[data-slot="waterfall-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive, pick: (fx) => Math.max(0, Math.min(data.length - 1, Math.floor(fx * data.length))) }))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        grown = true
        refresh()
      })))
    },
    setData(v: WaterfallStep[]) {
      data = v ?? []
      active = -1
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
