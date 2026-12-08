// Funnel: each stage a bar as wide as its share of the first, growing out from the centre one
// after another, with the conversion from the stage before between them. Bars ease to new
// widths when the data changes; pointing at a stage highlights it.
import { store } from '../store'
import { formatter } from './chart-scale'
import { whenVisible } from './chart-kit'
import type { ChartDatum } from './bar-chart'
export type { ChartDatum } from './bar-chart'

export function createFunnelChart(options: { data: ChartDatum[]; format?: Intl.NumberFormatOptions }) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let shown = false
  let active = -1
  let stops: (() => void)[] = []
  const pct = (v: number) => new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 }).format(v)
  const build = () => {
    const first = Math.max(1, data[0]?.value ?? 1)
    return {
      stages: data.map((d, i) => ({
        id: `${i}-${d.label}`,
        label: d.label,
        value: fmt(d.value),
        width: `${shown ? Math.max(4, (Math.max(0, d.value) / first) * 100) : 0}%`,
        of: pct(d.value / first),
        step: i ? pct(d.value / Math.max(1, data[i - 1].value)) : '',
        drop: i ? `${pct(1 - d.value / Math.max(1, data[i - 1].value))} drop` : '',
        index: i,
        active: i === active,
        dim: active >= 0 && i !== active,
      })),
      summary: data.map((d, i) => `${d.label} ${fmt(d.value)}${i ? `, ${pct(d.value / Math.max(1, data[i - 1].value))} of the stage before` : ''}`).join('; '),
      overall: data.length > 1 ? pct((data.at(-1)!.value) / first) : '',
    }
  }
  const s = store(build())
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        shown = true
        s.set(build())
      })))
    },
    setData(v: ChartDatum[]) {
      data = v ?? []
      s.set(build())
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build())
    },
    highlight(i: number) {
      active = i
      s.set(build())
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
