// Pie chart: slices open like a fan when the chart comes into view and re-divide smoothly when
// the data changes. Pointing at a slice (or its legend entry, or arrowing round them) pulls it
// out from the centre and shows its share.
import { store } from '../store'
import { formatter } from './chart-scale'
import { tweener, navigate, whenVisible, seriesColor } from './chart-kit'

export interface PieDatum { label: string; value: number; color?: string }
type Options = { data: PieDatum[]; format?: Intl.NumberFormatOptions }

const arc = (a0: number, a1: number, r = 90) => {
  if (a1 - a0 >= Math.PI * 2 - 1e-6) return `M100,${100 - r} A${r},${r} 0 1 1 99.99,${100 - r} Z`
  const p = (a: number) => `${(100 + Math.cos(a) * r).toFixed(2)},${(100 + Math.sin(a) * r).toFixed(2)}`
  return `M100,100 L${p(a0)} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`
}

export function createPieChart(options: Options) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let active = -1
  let started = false
  let stops: (() => void)[] = []
  const build = (shown: number[], sweep: number) => {
    const total = shown.reduce((n, v) => n + Math.max(0, v), 0) || 1
    const real = data.reduce((n, d) => n + Math.max(0, d.value), 0) || 1
    let a = -Math.PI / 2
    const slices = data.map((d, i) => {
      const span = (Math.max(0, shown[i] ?? 0) / total) * Math.PI * 2 * sweep
      const mid = a + span / 2
      const path = arc(a, a + span)
      a += span
      return { id: d.label, label: d.label, path, color: seriesColor(i, d.color), dx: `${(Math.cos(mid) * 8).toFixed(2)}px`, dy: `${(Math.sin(mid) * 8).toFixed(2)}px`, value: fmt(d.value), share: `${Math.round((Math.max(0, d.value) / real) * 100)}%`, active: i === active, dim: active >= 0 && i !== active, index: i }
    })
    const hit = slices[active]
    return { slices, tip: hit ? { label: hit.label, value: hit.value, share: hit.share } : null, summary: slices.map((x) => `${x.label} ${x.share}`).join(', ') }
  }
  let sweep = 0
  const tw = tweener((v) => s.set(build(v, sweep)), 800)
  const fan = tweener(([v]) => {
    sweep = v
    s.set(build(data.map((d) => d.value), v))
  }, 1000)
  const s = store(build(data.map((d) => d.value), 0))
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    s.set(build(tw.values.length === data.length ? tw.values : data.map((d) => d.value), sweep))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector<HTMLElement>('[data-slot="pie-chart-plot"]')
      stops.push(navigate(plot, {
        count: () => data.length,
        active: () => active,
        set: setActive,
        pick: (fx, fy) => {
          const dx = fx - 0.5
          const dy = fy - 0.5
          if (Math.hypot(dx, dy) > 0.5) return -1
          const total = data.reduce((n, d) => n + Math.max(0, d.value), 0) || 1
          let a = (Math.atan2(dy, dx) + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2)
          for (let i = 0; i < data.length; i++) {
            a -= (Math.max(0, data[i].value) / total) * Math.PI * 2
            if (a <= 0) return i
          }
          return data.length - 1
        },
      }))
      stops.push(whenVisible(el, () => {
        started = true
        fan.to([1], { from: [0] })
      }))
    },
    setData(v: PieDatum[]) {
      const before = data.map((d) => d.value)
      data = v ?? []
      active = -1
      if (started) tw.to(data.map((d) => d.value), { from: before.length === data.length ? before : undefined })
      else s.set(build(data.map((d) => d.value), sweep))
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build(data.map((d) => d.value), sweep))
    },
    highlight(i: number) {
      setActive(i)
    },
    destroy() {
      tw.stop()
      fan.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
