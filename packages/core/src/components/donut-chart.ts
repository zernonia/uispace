// Donut chart: segments sweep in around the ring one after another; pointing at a segment or
// its legend entry lifts it and shows its share in the middle.
import { animate } from 'animejs'
import { store } from '../store'
import { formatter } from './chart-scale'

export interface DonutDatum { label: string; value: number; color?: string }
export interface DonutSegment { id: string; label: string; value: string; share: string; dash: string; offset: number; color: string; active: boolean; dim: boolean; index: number }

const C = 2 * Math.PI * 40 // circumference of r=40 in a 100 viewBox
const PALETTE = ['var(--ui-primary)', 'color-mix(in oklab, var(--ui-primary) 55%, #f472b6)', 'color-mix(in oklab, var(--ui-primary) 45%, #22d3ee)', 'color-mix(in oklab, var(--ui-primary) 35%, #f59e0b)', 'color-mix(in oklab, var(--ui-primary) 30%, #10b981)', 'color-mix(in oklab, var(--ui-primary) 25%, #94a3b8)']

export function createDonutChart(options: { data: DonutDatum[]; label?: string; format?: Intl.NumberFormatOptions }) {
  let data = options.data ?? []
  let label = options.label ?? 'Total'
  let fmt = formatter(options.format)
  let active: string | null = null
  let root: HTMLElement | undefined
  const build = () => {
    const total = data.reduce((n, d) => n + Math.max(0, d.value), 0) || 1
    let at = 0
    const gap = data.length > 1 ? 1.2 : 0
    const segments = data.map((d, index) => {
      const len = (Math.max(0, d.value) / total) * C
      const seg = { id: d.label, label: d.label, value: fmt(d.value), share: `${Math.round((d.value / total) * 100)}%`, dash: `${Math.max(0, len - gap)} ${C}`, offset: -at, color: d.color ?? PALETTE[index % PALETTE.length], active: active === d.label, dim: active !== null && active !== d.label, index }
      at += len
      return seg
    })
    const hit = segments.find((x) => x.active)
    return { segments, center: hit ? hit.share : fmt(total), caption: hit ? hit.label : label, summary: segments.map((x) => `${x.label} ${x.share}`).join(', ') }
  }
  const s = store(build() as { segments: DonutSegment[]; center: string; caption: string; summary: string })
  const sweep = () => {
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const arcs = [...root.querySelectorAll<SVGCircleElement>('[data-slot="donut-chart-segment"]')]
    arcs.forEach((a, i) => {
      const [len] = a.getAttribute('stroke-dasharray')!.split(' ').map(Number)
      animate(a, { strokeDasharray: [`0 ${C}`, `${len} ${C}`], duration: 700, delay: i * 120, ease: 'outCubic' })
    })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      sweep()
    },
    setData(next: DonutDatum[]) {
      data = next ?? []
      s.set(build())
      requestAnimationFrame(sweep)
    },
    setLabel(next: string | undefined) {
      label = next ?? 'Total'
      s.set(build())
    },
    setFormat(next: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(next)
      s.set(build())
    },
    focus(id: string | null) {
      if (id === active) return
      active = id
      s.set(build())
    },
    destroy() {},
  }
}
