// Sunburst: a hierarchy as rings, the inner ring for the top level and each ring outward for the
// level inside it. The rings sweep open when the chart comes into view. Pointing at a segment
// lights it and its parents and puts its share in the middle; a segment with children opens to
// fill the whole circle (the segments morph there) and the middle leads back out.
import { store } from '../store'
import { formatter } from './chart-scale'
import { tweener, whenVisible, seriesColor, chartId } from './chart-kit'
import type { TreemapNode } from './treemap-chart'

export type SunburstNode = TreemapNode
type Options = { data: SunburstNode[]; label?: string; format?: Intl.NumberFormatOptions }
type Seg = { id: string; label: string; depth: number; a0: number; a1: number; value: number; color: string; parent: string; open: boolean; path: string[] }

const total = (n: SunburstNode): number => (n.children?.length ? n.children.reduce((s, c) => s + total(c), 0) : Math.max(0, n.value ?? 0))
const TAU = Math.PI * 2
const R0 = 30 // inner radius
const RING = 22 // ring thickness
const GAP = 1.5

const arc = (a0: number, a1: number, r0: number, r1: number) => {
  const span = a1 - a0
  if (span <= 1e-4) return ''
  const pad = Math.min(span / 4, 0.6 / r1) // a hairline gap between neighbours
  const s = a0 + pad - Math.PI / 2
  const e = a1 - pad - Math.PI / 2
  const big = e - s > Math.PI ? 1 : 0
  const p = (a: number, r: number) => `${(100 + Math.cos(a) * r).toFixed(2)},${(100 + Math.sin(a) * r).toFixed(2)}`
  if (span >= TAU - 1e-4) return `M${p(-Math.PI / 2, r1)} A${r1},${r1} 0 1 1 ${p(-Math.PI / 2 - 1e-3, r1)} L${p(-Math.PI / 2 - 1e-3, r0)} A${r0},${r0} 0 1 0 ${p(-Math.PI / 2, r0)} Z`
  return `M${p(s, r1)} A${r1},${r1} 0 ${big} 1 ${p(e, r1)} L${p(e, r0)} A${r0},${r0} 0 ${big} 0 ${p(s, r0)} Z`
}

export function createSunburstChart(options: Options) {
  let data = options.data ?? []
  let rootLabel = options.label ?? 'Total'
  let fmt = formatter(options.format)
  let focus: string[] = []
  let hover = ''
  let stops: (() => void)[] = []
  const uid = chartId('us-sunburst')

  // Every segment under the focused node, with its target angles.
  const layout = () => {
    let list = data
    let color: string | undefined
    let top = -1
    for (const label of focus) {
      const i = list.findIndex((n) => n.label === label)
      if (!list[i]?.children?.length) break
      if (top < 0) top = i
      color = color ?? list[i].color
      list = list[i].children!
    }
    const segs: Seg[] = []
    const walk = (nodes: SunburstNode[], a0: number, a1: number, depth: number, parent: string, path: string[], inherited?: string) => {
      const sum = nodes.reduce((s, n) => s + total(n), 0) || 1
      let a = a0
      nodes.forEach((n, i) => {
        const v = total(n)
        const span = ((a1 - a0) * v) / sum
        const id = [...path, n.label].join('/')
        const base = inherited ?? seriesColor(top >= 0 ? top : i, n.color ?? color)
        const c = depth === 0 ? base : `color-mix(in oklab, ${n.color ?? base} ${Math.max(40, 92 - depth * 18 - (i % 3) * 9)}%, var(--us-raised))`
        segs.push({ id, label: n.label, depth, a0: a, a1: a + span, value: v, color: c, parent, open: !!n.children?.length, path: [...path, n.label] })
        if (n.children?.length && depth < 2) walk(n.children, a, a + span, depth + 1, id, [...path, n.label], base)
        a += span
      })
    }
    walk(list, 0, TAU, 0, '', focus)
    return { segs, sum: list.reduce((s, n) => s + total(n), 0) }
  }

  let target = layout()
  let from = new Map<string, [number, number]>()
  let progress = 1 // the first layout is already in place; the sweep opens it
  let sweep = 0

  const build = () => {
    const ease = progress
    const segs = target.segs.map((g) => {
      const f = from.get(g.id)
      const mid = (g.a0 + g.a1) / 2
      const [s0, s1] = f ?? [mid, mid]
      const a0 = (s0 + (g.a0 - s0) * ease) * sweep
      const a1 = (s1 + (g.a1 - s1) * ease) * sweep
      return { ...g, a0, a1 }
    })
    const lit = new Set<string>()
    if (hover) {
      let h: Seg | undefined = target.segs.find((g) => g.id === hover)
      while (h) {
        lit.add(h.id)
        h = target.segs.find((g) => g.id === h!.parent)
      }
    }
    const hit = target.segs.find((g) => g.id === hover)
    const share = (v: number) => `${Math.round((v / (target.sum || 1)) * 1000) / 10}%`
    return {
      uid,
      segments: segs.map((g) => ({
        id: g.id,
        label: g.label,
        d: arc(g.a0, g.a1, R0 + g.depth * (RING + GAP), R0 + g.depth * (RING + GAP) + RING),
        color: g.color,
        depth: g.depth,
        open: g.open,
        lit: lit.has(g.id),
        dim: !!hover && !lit.has(g.id),
        aria: `${g.label}: ${fmt(g.value)}, ${share(g.value)}${g.open ? ', opens' : ''}`,
      })),
      legend: target.segs.filter((g) => g.depth === 0).map((g) => ({ id: g.id, label: g.label, color: g.color, value: fmt(g.value), share: share(g.value), open: g.open, lit: lit.has(g.id) })),
      center: hit ? { label: hit.label, value: fmt(hit.value), share: share(hit.value) } : { label: focus.at(-1) ?? rootLabel, value: fmt(target.sum), share: focus.length ? 'Back' : '' },
      focused: focus.length > 0,
      crumbs: [rootLabel, ...focus].join(' › '),
      summary: `${[rootLabel, ...focus].join(', ')}: ${target.segs.filter((g) => g.depth === 0).map((g) => `${g.label} ${share(g.value)}`).join(', ')}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const morph = tweener(([p]) => {
    progress = p
    refresh()
  }, 750)
  const open = tweener(([p]) => {
    sweep = p
    refresh()
  }, 1100)
  const go = (next: string[]) => {
    // Where each segment is now, so the next layout grows out of it.
    const now = new Map<string, [number, number]>()
    for (const g of target.segs) {
      const f = from.get(g.id)
      const mid = (g.a0 + g.a1) / 2
      const [s0, s1] = f ?? [mid, mid]
      now.set(g.id, [s0 + (g.a0 - s0) * progress, s1 + (g.a1 - s1) * progress])
    }
    const was = focus.join('/')
    focus = next
    hover = ''
    target = layout()
    if (was) now.set(was, [0, TAU])
    // Segments that were showing grow from where they were; new ones from their parent's place,
    // or, failing that, from nothing at their own middle.
    from = new Map()
    for (const g of target.segs) {
      const mid = (g.a0 + g.a1) / 2
      from.set(g.id, now.get(g.id) ?? now.get(g.parent) ?? [mid, mid])
    }
    progress = 0
    morph.to([1], { from: [0] })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(whenVisible(el, () => open.to([1], { from: [0] })))
    },
    /** Lights a segment by id ('' for none). */
    highlight(id: string) {
      if (id === hover) return
      hover = id
      refresh()
    },
    /** Opens the segment with this id, when it has children. */
    open(id: string) {
      const g = target.segs.find((x) => x.id === id)
      if (!g?.open) return
      go(g.path)
    },
    /** Goes one level back out. */
    back() {
      if (focus.length) go(focus.slice(0, -1))
    },
    setData(v: SunburstNode[]) {
      data = v ?? []
      focus = []
      hover = ''
      const old = new Map(target.segs.map((g) => [g.id, [g.a0, g.a1] as [number, number]]))
      target = layout()
      from = old
      progress = 0
      morph.to([1], { from: [0] })
    },
    setLabel(v: string | undefined) {
      rootLabel = v ?? 'Total'
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    destroy() {
      morph.stop()
      open.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
