// Candlestick chart: open, high, low and close for each period, rising candles hollow-bright and
// falling ones solid, with volume as faint bars along the bottom. The candles grow out of their
// opening price one after another. Pointing at a period (or the arrow keys) draws a crosshair
// with the close tagged on the price axis, and a tooltip with all four prices and the change.
import { store } from '../store'
import { formatter, niceRange } from './chart-scale'
import { navigate, whenVisible } from './chart-kit'

export interface Candle { label: string; open: number; high: number; low: number; close: number; volume?: number }
type Options = { data: Candle[]; format?: Intl.NumberFormatOptions }

export function createCandlestickChart(options: Options) {
  let data = options.data ?? []
  let fmt = formatter(options.format ?? { maximumFractionDigits: 2 })
  let active = -1
  let grown = false
  let stops: (() => void)[] = []
  const build = () => {
    const sc = data.length ? niceRange(Math.min(...data.map((d) => d.low)), Math.max(...data.map((d) => d.high))) : niceRange(0, 1)
    const vmax = Math.max(1, ...data.map((d) => d.volume ?? 0))
    const n = data.length || 1
    const candles = data.map((d, i) => {
      const up = d.close >= d.open
      const top = sc.y(Math.max(d.open, d.close))
      const bottom = sc.y(Math.min(d.open, d.close))
      const at = sc.y(d.open)
      return {
        id: `${i}-${d.label}`,
        label: d.label,
        index: i,
        up,
        wickTop: `${grown ? sc.y(d.high) : at}%`,
        wickH: `${grown ? sc.y(d.low) - sc.y(d.high) : 0}%`,
        top: `${grown ? top : at}%`,
        h: `${grown ? Math.max(bottom - top, 0.5) : 0}%`,
        vol: d.volume ? `${grown ? (d.volume / vmax) * 100 : 0}%` : '',
        active: i === active,
        dim: active >= 0 && i !== active,
        minor: n > 12 && i % Math.ceil(n / 8) !== 0,
      }
    })
    const d = data[active]
    const prev = data[active - 1]
    const change = d ? d.close - (prev?.close ?? d.open) : 0
    const pct = d ? (change / (prev?.close ?? d.open)) * 100 : 0
    return {
      candles,
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      tip: d
        ? {
          label: d.label,
          x: ((active + 0.5) / n) * 100,
          y: sc.y(d.close),
          side: (active + 0.5) / n > 0.6 ? 'left' : 'right',
          up: change >= 0,
          price: fmt(d.close),
          rows: [['Open', d.open], ['High', d.high], ['Low', d.low], ['Close', d.close]].map(([k, v]) => ({ id: k as string, label: k as string, value: fmt(v as number) })),
          change: `${change >= 0 ? '+' : '−'}${fmt(Math.abs(change))} (${change >= 0 ? '+' : '−'}${Math.abs(pct).toFixed(2)}%)`,
          volume: d.volume ? new Intl.NumberFormat(undefined, { notation: 'compact' }).format(d.volume) : '',
        }
        : null,
      summary: `${data.length} periods from ${data[0]?.label ?? ''} to ${data.at(-1)?.label ?? ''}. ${data.map((x) => `${x.label}: open ${fmt(x.open)}, high ${fmt(x.high)}, low ${fmt(x.low)}, close ${fmt(x.close)}`).join('; ')}`,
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
      stops.push(navigate(el?.querySelector('[data-slot="candlestick-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive, pick: (fx) => Math.max(0, Math.min(data.length - 1, Math.floor(fx * data.length))) }))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        grown = true
        refresh()
      })))
    },
    setData(v: Candle[]) {
      data = v ?? []
      active = -1
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v ?? { maximumFractionDigits: 2 })
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
