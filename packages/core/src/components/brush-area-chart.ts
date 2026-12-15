// Area chart with a brush: a long series, its upper and lower bounds as a shaded band, and a
// small overview underneath with a window you drag to choose the range the main chart shows.
// Drag the window to pan, its edges to resize, or anywhere else in the overview to draw a new
// one; double-click to see everything again. A pinch (or ctrl + wheel) on the main chart zooms
// around the pointer. The y axis rescales to what is in view, and the point under the pointer
// lists every value.
import { bindDrag } from '@ui-sdk/core'
import { store } from '../store'
import { formatter } from './chart-scale'
import { scale, legendOf, toggleSeries, navigate, whenVisible, seriesColor, tweener, smoothPath, chartId, type ChartSeries, type ChartRow } from './chart-kit'
export type { ChartRow } from './chart-kit'

export interface BrushSeries extends ChartSeries {
  kind?: 'area' | 'line'
  dashed?: boolean
  /** Keys in each row's `values` for a band drawn behind this series (e.g. a forecast's bounds). */
  low?: string
  high?: string
}
type Options = {
  series: BrushSeries[]
  data: ChartRow[]
  /** The first and last row in view, as indexes; everything when left out. */
  range?: [number, number]
  format?: Intl.NumberFormatOptions
  onRangeChange?: (e: { start: number; end: number; from: string; to: string }) => void
}

const MIN_SPAN = 3

export function createBrushAreaChart(options: Options) {
  let series = options.series ?? []
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let opts = options
  const hidden = new Set<string>()
  const uid = chartId('us-brush')
  let last = () => Math.max(1, data.length - 1)
  let win: [number, number] = options.range ? [options.range[0], options.range[1]] : [0, last()]
  let active = -1
  let grow = 0
  let dragging = ''
  let stops: (() => void)[] = []

  const clamp = ([a, b]: [number, number]): [number, number] => {
    const max = last()
    const span = Math.min(max, Math.max(Math.min(MIN_SPAN, max), b - a))
    let s = Math.max(0, Math.min(a, max - span))
    return [s, s + span]
  }
  win = clamp(win)

  const build = () => {
    const [a, b] = win
    const span = b - a || 1
    const on = series.filter((s) => !hidden.has(s.id))
    const lo = Math.max(0, Math.floor(a))
    const hi = Math.min(data.length - 1, Math.ceil(b))
    const vals = (rows: ChartRow[]) => rows.flatMap((r) => on.flatMap((s) => [r.values[s.id], s.high ? r.values[s.high] : undefined, s.low ? r.values[s.low] : undefined].filter((v): v is number => typeof v === 'number')))
    const sc = scale(vals(data.slice(lo, hi + 1)))
    const all = scale(vals(data))
    const x = (i: number) => ((i - a) / span) * 100
    const nx = (i: number) => (i / last()) * 100
    // Grow from the baseline the first time the chart is seen.
    const y = (v: number, s = sc) => s.y(v * grow)
    const zero = sc.y(0)
    const paths = (X: (i: number) => number, S: typeof sc) => series.map((s, si) => {
      const pts = data.map((r, i) => ({ x: X(i), y: y(r.values[s.id] ?? NaN, S), ok: typeof r.values[s.id] === 'number' })).filter((p) => p.ok)
      const line = smoothPath(pts)
      const bandTop = s.high ? data.map((r, i) => ({ x: X(i), y: y(r.values[s.high!] ?? NaN, S), ok: typeof r.values[s.high!] === 'number' })).filter((p) => p.ok) : []
      const bandBottom = s.low ? data.map((r, i) => ({ x: X(i), y: y(r.values[s.low!] ?? NaN, S), ok: typeof r.values[s.low!] === 'number' })).filter((p) => p.ok).reverse() : []
      const base = S.y(0)
      return {
        id: s.id,
        color: seriesColor(si, s.color),
        grad: `${uid}-${s.id}`,
        fill: `url(#${uid}-${s.id})`,
        line,
        area: (s.kind ?? 'area') === 'area' && pts.length ? `${line} L${pts.at(-1)!.x},${base} L${pts[0].x},${base} Z` : '',
        band: bandTop.length && bandBottom.length ? `${smoothPath(bandTop)} L${smoothPath(bandBottom).slice(1)} Z` : '',
        dashed: !!s.dashed,
        on: !hidden.has(s.id),
      }
    })
    // About six labels across the view, on whole rows.
    const step = Math.max(1, Math.ceil(span / 6))
    const labels: { id: string; label: string; x: number }[] = []
    for (let i = Math.ceil(a / step) * step; i <= b; i += step) {
      // A label too close to an edge would be cut by it: leave it out.
      const at = x(i)
      if (data[i] && at >= 4 && at <= 96) labels.push({ id: `${i}`, label: data[i].label, x: at })
    }
    const row = data[active]
    return {
      uid,
      paths: paths(x, sc),
      mini: paths(nx, all).map((p) => ({ id: p.id, color: p.color, line: p.line, on: p.on })),
      legend: legendOf(series, hidden),
      ticks: sc.ticks.map((t) => ({ id: String(t), label: fmt(t), y: sc.y(t) })),
      labels,
      zero,
      window: { left: `${nx(a)}%`, width: `${nx(b) - nx(a)}%`, from: data[Math.round(a)]?.label ?? '', to: data[Math.round(b)]?.label ?? '', start: Math.round(a), end: Math.round(b), max: last(), full: a <= 0 && b >= last() },
      dragging,
      tip: row
        ? {
          label: row.label,
          x: x(active),
          side: x(active) > 60 ? 'left' : 'right',
          rows: on.filter((s) => typeof row.values[s.id] === 'number').map((s) => ({
            id: s.id,
            label: s.label,
            color: seriesColor(series.indexOf(s), s.color),
            value: fmt(row.values[s.id]),
            range: s.low && s.high && typeof row.values[s.low] === 'number' && typeof row.values[s.high] === 'number' ? `${fmt(row.values[s.low])} – ${fmt(row.values[s.high])}` : '',
            y: `${sc.y(row.values[s.id])}%`,
          })),
        }
        : null,
      summary: `${series.map((s) => s.label).join(', ')}, showing ${data[Math.round(a)]?.label ?? ''} to ${data[Math.round(b)]?.label ?? ''} of ${data[0]?.label ?? ''} to ${data.at(-1)?.label ?? ''}.`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const emit = () => opts.onRangeChange?.({ start: Math.round(win[0]), end: Math.round(win[1]), from: data[Math.round(win[0])]?.label ?? '', to: data[Math.round(win[1])]?.label ?? '' })
  const setWin = (next: [number, number], quiet = false) => {
    const c = clamp(next)
    if (c[0] === win[0] && c[1] === win[1]) return
    win = c
    if (active >= 0 && (active < win[0] || active > win[1])) active = -1
    refresh()
    if (!quiet) emit()
  }
  const glide = tweener(([p0, p1]) => setWin([p0, p1], true), 600)
  const glideTo = (next: [number, number]) => {
    const c = clamp(next)
    glide.to(c, { from: [...win] })
    setTimeout(emit, 620)
  }
  const appear = tweener(([v]) => {
    grow = v
    refresh()
  }, 900)
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector<HTMLElement>('[data-slot="brush-area-chart-plot"]')
      const nav = el?.querySelector<HTMLElement>('[data-slot="brush-area-chart-navigator"]')
      stops.push(navigate(plot, {
        count: () => data.length,
        active: () => active,
        set: (i) => setActive(i < 0 ? -1 : Math.max(Math.ceil(win[0]), Math.min(Math.floor(win[1]), i))),
        pick: (fx) => Math.round(win[0] + fx * (win[1] - win[0])),
      }))
      // Pinch or ctrl + wheel: zoom around the pointer.
      const wheel = (e: WheelEvent) => {
        if (!e.ctrlKey || !plot) return
        e.preventDefault()
        const r = plot.getBoundingClientRect()
        const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
        const [a, b] = win
        const at = a + f * (b - a)
        const k = Math.exp(e.deltaY * 0.01)
        setWin([at - (at - a) * k, at + (b - at) * k])
      }
      plot?.addEventListener('wheel', wheel, { passive: false })
      stops.push(() => plot?.removeEventListener('wheel', wheel))
      // The overview: drag the window, its edges, or draw a new window.
      const down = (e: PointerEvent) => {
        if (!nav || e.button !== 0) return
        e.preventDefault()
        glide.stop()
        const r = nav.getBoundingClientRect()
        const at = (cx: number) => Math.max(0, Math.min(1, (cx - r.left) / r.width)) * last()
        const t = e.target as HTMLElement
        const handle = t.closest<HTMLElement>('[data-slot="brush-area-chart-handle"]')?.dataset.edge
        const inside = !!t.closest('[data-slot="brush-area-chart-window"]')
        const start = at(e.clientX)
        const [a0, b0] = win
        dragging = handle ? 'resize' : inside ? 'pan' : 'draw'
        refresh()
        const move = (cx: number) => {
          const p = at(cx)
          if (handle === 'start') setWin(p < b0 - MIN_SPAN ? [p, b0] : [b0 - MIN_SPAN, b0])
          else if (handle === 'end') setWin(p > a0 + MIN_SPAN ? [a0, p] : [a0, a0 + MIN_SPAN])
          else if (inside) setWin([a0 + p - start, b0 + p - start])
          else if (Math.abs(p - start) >= 0.5) setWin([Math.min(p, start), Math.max(p, start)])
        }
        stops.push(bindDrag(nav, e, {
          threshold: 0,
          onMove: (m: { x: number }) => move(m.x),
          onEnd: () => {
            dragging = ''
            refresh()
          },
        }))
      }
      const dbl = () => glideTo([0, last()])
      const key = (e: KeyboardEvent) => {
        const edge = (e.target as HTMLElement).dataset.edge
        const d = ({ ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -5, PageUp: 5 } as Record<string, number>)[e.key]
        const [a, b] = win
        if (d != null) {
          if (edge === 'start') setWin([Math.min(a + d, b - MIN_SPAN), b])
          else if (edge === 'end') setWin([a, Math.max(b + d, a + MIN_SPAN)])
          else setWin([a + d, b + d])
        } else if (e.key === 'Home') setWin([0, b - a])
        else if (e.key === 'End') setWin([last() - (b - a), last()])
        else if (e.key === 'Escape' || e.key === 'Enter') glideTo([0, last()])
        else return
        e.preventDefault()
      }
      nav?.addEventListener('pointerdown', down)
      nav?.addEventListener('dblclick', dbl)
      nav?.addEventListener('keydown', key)
      stops.push(() => {
        nav?.removeEventListener('pointerdown', down)
        nav?.removeEventListener('dblclick', dbl)
        nav?.removeEventListener('keydown', key)
      })
      stops.push(whenVisible(el, () => appear.to([1], { from: [0] })))
    },
    /** Shows rows `start` to `end` (indexes), gliding there. */
    zoom(start: number, end: number) {
      glideTo([start, end])
    },
    /** Shows everything again. */
    reset() {
      glideTo([0, last()])
    },
    toggle(id: string) {
      toggleSeries(series, hidden, id)
      refresh()
    },
    setSeries(v: BrushSeries[]) {
      series = v ?? []
      refresh()
    },
    setData(v: ChartRow[]) {
      const wasFull = win[0] <= 0 && win[1] >= last()
      data = v ?? []
      active = -1
      win = clamp(wasFull ? [0, last()] : win)
      refresh()
    },
    setRange(v: [number, number] | undefined) {
      if (v) setWin([v[0], v[1]], true)
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    destroy() {
      glide.stop()
      appear.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
