// Revenue panel: the total for the chosen range counts to its new value, and the area chart
// and the breakdown pie morph with it, when you switch between ranges (7 days, 30 days, 12
// months…).
import { animate } from 'animejs'
import { store } from '../store'
import { onVisible } from './reveal'
import type { ChartSeries, ChartRow } from '../components/chart-kit'
import type { PieDatum } from '../components/pie-chart'
export type { ChartSeries, ChartRow } from '../components/chart-kit'

export interface RevenueRange { id: string; label: string; total: number; delta: number; rows: ChartRow[]; breakdown: PieDatum[] }
type Options = { heading: string; series: ChartSeries[]; ranges: RevenueRange[]; range?: string; currency?: string; onRangeChange?: (e: { id: string }) => void }

export function createDashboardRevenue(options: Options) {
  let opts = options
  let ranges = options.ranges ?? []
  let active = options.range ?? ranges[0]?.id ?? ''
  let shown = 0
  let tween: { pause(): unknown } | undefined
  let stop = () => {}
  const money = (v: number) => new Intl.NumberFormat(undefined, { style: 'currency', currency: opts.currency ?? 'USD', maximumFractionDigits: 0 }).format(v)
  const current = () => ranges.find((r) => r.id === active) ?? ranges[0]
  const view = () => {
    const r = current()
    const d = r?.delta ?? 0
    return {
      tabs: ranges.map((x) => ({ id: x.id, label: x.label, active: x.id === r?.id })),
      rows: r?.rows ?? [],
      breakdown: r?.breakdown ?? [],
      total: money(Math.round(shown)),
      final: money(r?.total ?? 0),
      up: d >= 0,
      delta: `${d >= 0 ? '↑' : '↓'} ${Math.abs(d)}%`,
      deltaLabel: `${d >= 0 ? 'Up' : 'Down'} ${Math.abs(d)}% on the period before`,
      period: r?.label ?? '',
    }
  }
  const s = store({ heading: options.heading ?? '', series: options.series ?? [], ...view(), visible: false })
  const count = () => {
    const target = current()?.total ?? 0
    tween?.pause()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown = target
      return s.set(view())
    }
    const t = { v: shown }
    tween = animate(t, { v: target, duration: 900, ease: 'outExpo', onUpdate: () => {
      shown = t.v
      s.set(view())
    } })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => {
        s.set({ visible: true })
        count()
      }, 0.15)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setHeading: (v: string) => s.set({ heading: v ?? '' }),
    setSeries: (v: ChartSeries[]) => s.set({ series: v ?? [] }),
    setRanges(v: RevenueRange[]) {
      ranges = v ?? []
      if (!ranges.some((r) => r.id === active)) active = ranges[0]?.id ?? ''
      s.set(view())
      if (s.getState().visible) count()
    },
    setRange(v: string | undefined) {
      if (v && v !== active) this.select(v)
    },
    setCurrency(v: string | undefined) {
      opts = { ...opts, currency: v }
      s.set(view())
    },
    select(id: string) {
      if (id === active) return
      active = id
      s.set(view())
      if (s.getState().visible) count()
      opts.onRangeChange?.({ id })
    },
    destroy() {
      stop()
      tween?.pause()
    },
  }
}
