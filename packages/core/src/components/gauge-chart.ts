// Gauge: a half dial with coloured zones, a needle that springs to the value (overshooting a
// little, like a real one) and the number counting to match.
import { store } from '../store'
import { formatter } from './chart-scale'
import { tweener, whenVisible } from './chart-kit'

export interface GaugeZone { to: number; tone: 'good' | 'warn' | 'bad' | 'neutral' }
type Options = { value: number; min?: number; max?: number; label?: string; zones?: GaugeZone[]; format?: Intl.NumberFormatOptions }

export function createGaugeChart(options: Options) {
  let opts = options
  let fmt = formatter(options.format)
  let started = false
  let stops: (() => void)[] = []
  const lo = () => opts.min ?? 0
  const hi = () => opts.max ?? 100
  const frac = (v: number) => Math.max(0, Math.min(1, (v - lo()) / (hi() - lo() || 1)))
  const build = (shown: number) => {
    const v = opts.value ?? 0
    const zones = (opts.zones ?? []).slice().sort((a, b) => a.to - b.to)
    let from = lo()
    const arcs = zones.map((z, i) => {
      const a = frac(from)
      const b = frac(z.to)
      from = z.to
      return { id: `${i}`, tone: z.tone, dash: `${((b - a) * 100).toFixed(2)} 200`, offset: (-a * 100).toFixed(2) }
    })
    const zone = zones.find((z) => v <= z.to)?.tone ?? 'neutral'
    return {
      arcs,
      fill: `${(frac(shown) * 100).toFixed(2)} 200`,
      // The needle goes straight to the target; the theme springs it there.
      angle: `${((started ? frac(v) : 0) * 180 - 90).toFixed(2)}deg`,
      text: fmt(Math.round(shown * 10) / 10),
      tone: zone,
      label: opts.label ?? '',
      min: fmt(lo()),
      max: fmt(hi()),
      valueNow: v,
      valueMin: lo(),
      valueMax: hi(),
      valueText: `${fmt(v)}${opts.label ? ` ${opts.label}` : ''}, between ${fmt(lo())} and ${fmt(hi())}`,
    }
  }
  const tw = tweener(([v]) => s.set(build(v)), 1300)
  const s = store(build(lo()))
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(whenVisible(el, () => {
        started = true
        tw.to([opts.value ?? 0], { from: [lo()] })
      }))
    },
    setValue(v: number) {
      opts = { ...opts, value: v }
      if (started) tw.to([v ?? 0])
      else s.set(build(lo()))
    },
    setMin(v: number | undefined) {
      opts = { ...opts, min: v }
      s.set(build(started ? tw.values[0] ?? lo() : lo()))
    },
    setMax(v: number | undefined) {
      opts = { ...opts, max: v }
      s.set(build(started ? tw.values[0] ?? lo() : lo()))
    },
    setLabel(v: string | undefined) {
      opts = { ...opts, label: v }
      s.set(build(started ? tw.values[0] ?? lo() : lo()))
    },
    setZones(v: GaugeZone[] | undefined) {
      opts = { ...opts, zones: v }
      s.set(build(started ? tw.values[0] ?? lo() : lo()))
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build(started ? tw.values[0] ?? lo() : lo()))
    },
    destroy() {
      tw.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
