// Line chart: the line draws itself in, an area fades in under it, and a crosshair with the
// value follows the pointer (or the arrow keys) from point to point.
import { animate } from 'animejs'
import { store } from '../store'
import { niceMax, ticks, formatter } from './chart-scale'
import { chartId } from './chart-kit'
import type { ChartDatum } from './bar-chart'
export type { ChartDatum } from './bar-chart'

const W = 600
const H = 240

export interface LineChartState { grad: string; fill: string; line: string; area: string; ticks: { id: string; label: string; y: number }[]; labels: { id: string; label: string; x: number }[]; active: number; tip: { x: number; y: number; label: string; value: string } | null; summary: string }

export function createLineChart(options: { data: ChartDatum[]; format?: Intl.NumberFormatOptions }) {
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let root: HTMLElement | undefined
  let active = -1
  const gid = chartId('us-line')
  const points = () => {
    const top = niceMax(Math.max(0, ...data.map((d) => d.value)))
    return { top, pts: data.map((d, i) => ({ x: data.length > 1 ? (i / (data.length - 1)) * W : W / 2, y: H - (Math.max(0, d.value) / top) * H })) }
  }
  // A smooth curve through the points (monotone-ish cubic).
  const curve = (pts: { x: number; y: number }[]) =>
    pts.reduce((d, p, i) => {
      if (!i) return `M${p.x},${p.y}`
      const a = pts[i - 1]
      const c = (p.x - a.x) / 2.5
      return `${d} C${a.x + c},${a.y} ${p.x - c},${p.y} ${p.x},${p.y}`
    }, '')
  const build = (): LineChartState => {
    const { top, pts } = points()
    const line = curve(pts)
    const tip = active >= 0 && pts[active] ? { x: (pts[active].x / W) * 100, y: (pts[active].y / H) * 100, label: data[active].label, value: fmt(data[active].value) } : null
    return {
      grad: gid,
      fill: `url(#${gid})`,
      line,
      area: pts.length ? `${line} L${pts.at(-1)!.x},${H} L${pts[0].x},${H} Z` : '',
      ticks: ticks(top).map((t) => ({ id: String(t), label: fmt(t), y: 100 - (t / top) * 100 })),
      labels: data.map((d, i) => ({ id: d.label, label: d.label, x: (pts[i].x / W) * 100 })),
      active,
      tip,
      summary: data.map((d) => `${d.label} ${fmt(d.value)}`).join(', '),
    }
  }
  const s = store(build())
  const draw = () => {
    const path = root?.querySelector<SVGPathElement>('[data-slot="line-chart-line"]')
    if (!path || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const len = path.getTotalLength()
    path.style.strokeDasharray = `${len}`
    path.style.strokeDashoffset = `${len}`
    animate(path, { strokeDashoffset: [len, 0], duration: 1100, ease: 'inOutQuad', onComplete: () => (path.style.strokeDasharray = '') })
  }
  const nearest = (clientX: number) => {
    const r = root!.querySelector('[data-slot="line-chart-plot"]')!.getBoundingClientRect()
    const f = (clientX - r.left) / r.width
    return Math.max(0, Math.min(data.length - 1, Math.round(f * (data.length - 1))))
  }
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    s.set(build())
  }
  const onMove = (e: PointerEvent) => setActive(nearest(e.clientX))
  const onLeave = () => setActive(-1)
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') setActive(Math.min(data.length - 1, active + 1))
    else if (e.key === 'ArrowLeft') setActive(Math.max(0, active < 0 ? data.length - 1 : active - 1))
    else if (e.key === 'Escape') setActive(-1)
    else return
    e.preventDefault()
  }
  const plot = () => root?.querySelector<HTMLElement>('[data-slot="line-chart-plot"]')
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      plot()?.addEventListener('pointermove', onMove)
      plot()?.addEventListener('pointerleave', onLeave)
      plot()?.addEventListener('keydown', onKey)
      plot()?.addEventListener('blur', onLeave)
      draw()
    },
    setData(next: ChartDatum[]) {
      data = next ?? []
      active = -1
      s.set(build())
      requestAnimationFrame(draw)
    },
    setFormat(next: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(next)
      s.set(build())
    },
    destroy() {
      plot()?.removeEventListener('pointermove', onMove)
      plot()?.removeEventListener('pointerleave', onLeave)
      plot()?.removeEventListener('keydown', onKey)
      plot()?.removeEventListener('blur', onLeave)
    },
  }
}
