// Bar chart: bars that grow from the baseline one after another, a value over the bar under
// the pointer (or with focus), and gridlines on a rounded scale. Changing the data springs
// the bars to their new heights.
import { store } from '../store'
import { niceMax, ticks, formatter } from './chart-scale'

export interface ChartDatum { label: string; value: number }
export interface BarChartBar { id: string; label: string; value: string; pct: number; index: number; aria: string }

export function createBarChart(options: { data: ChartDatum[]; format?: Intl.NumberFormatOptions }) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let root: HTMLElement | undefined
  const build = () => {
    const top = niceMax(Math.max(0, ...data.map((d) => d.value)))
    return {
      bars: data.map((d, index) => ({ id: d.label, label: d.label, value: fmt(d.value), pct: (Math.max(0, d.value) / top) * 100, index, aria: `${d.label}: ${fmt(d.value)}` })),
      ticks: ticks(top).map((t) => ({ id: String(t), label: fmt(t) })),
    }
  }
  const s = store(build() as { bars: BarChartBar[]; ticks: { id: string; label: string }[] })
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      // Grow in on the first frame after mount (the theme animates the height).
      requestAnimationFrame(() => requestAnimationFrame(() => root?.setAttribute('data-ready', '')))
    },
    setData(next: ChartDatum[]) {
      data = next ?? []
      s.set(build())
    },
    setFormat(next: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(next)
      s.set(build())
    },
    destroy() {},
  }
}
