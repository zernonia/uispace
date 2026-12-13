// Treemap: rectangles sized by value, laid out squarified so they stay close to square. A tile
// with children opens into them (the tiles fly to their new places) and a breadcrumb leads back
// up. Pointing at a tile, or arrowing through them, shows its value and share.
import { store } from '../store'
import { formatter } from './chart-scale'
import { navigate, whenVisible, seriesColor } from './chart-kit'

export interface TreemapNode { label: string; value?: number; color?: string; children?: TreemapNode[] }
type Options = { data: TreemapNode[]; label?: string; format?: Intl.NumberFormatOptions }
type Box = { x: number; y: number; w: number; h: number }

const total = (n: TreemapNode): number => (n.children?.length ? n.children.reduce((s, c) => s + total(c), 0) : Math.max(0, n.value ?? 0))

/** Squarified layout (Bruls, Huizing, van Wijk) of `values` into `box`; returns a box per value. */
export function squarify(values: number[], box: Box): Box[] {
  const out: Box[] = new Array(values.length)
  const order = values.map((v, i) => ({ v: Math.max(0, v), i })).sort((a, b) => b.v - a.v)
  const sum = order.reduce((s, o) => s + o.v, 0)
  if (!sum) return values.map(() => ({ x: box.x, y: box.y, w: 0, h: 0 }))
  const scale = (box.w * box.h) / sum
  let rest = { ...box }
  let row: { v: number; i: number }[] = []
  const worst = (r: { v: number }[], side: number) => {
    const s = r.reduce((n, o) => n + o.v * scale, 0)
    const mx = Math.max(...r.map((o) => o.v * scale))
    const mn = Math.min(...r.map((o) => o.v * scale))
    return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn))
  }
  const place = (r: { v: number; i: number }[]) => {
    const s = r.reduce((n, o) => n + o.v * scale, 0)
    if (rest.w >= rest.h) {
      const w = s / rest.h
      let y = rest.y
      for (const o of r) {
        const h = (o.v * scale) / w
        out[o.i] = { x: rest.x, y, w, h }
        y += h
      }
      rest = { x: rest.x + w, y: rest.y, w: rest.w - w, h: rest.h }
    } else {
      const h = s / rest.w
      let x = rest.x
      for (const o of r) {
        const w = (o.v * scale) / h
        out[o.i] = { x, y: rest.y, w, h }
        x += w
      }
      rest = { x: rest.x, y: rest.y + h, w: rest.w, h: rest.h - h }
    }
  }
  for (const o of order) {
    if (!o.v) {
      out[o.i] = { x: rest.x, y: rest.y, w: 0, h: 0 }
      continue
    }
    const side = Math.min(rest.w, rest.h)
    if (!row.length || worst([...row, o], side) <= worst(row, side)) row.push(o)
    else {
      place(row)
      row = [o]
    }
  }
  if (row.length) place(row)
  return out
}

const RATIO = 2.4 // the plot's width over its height, so tiles come out square on screen

export function createTreemapChart(options: Options) {
  let data = options.data ?? []
  let rootLabel = options.label ?? 'All'
  let fmt = formatter(options.format)
  let path: string[] = [] // labels from the root down to the open node
  let active = -1
  let shown = false
  let stops: (() => void)[] = []
  const current = () => {
    let list = data
    let color: string | undefined
    let depthIndex = -1
    for (const label of path) {
      const i = list.findIndex((n) => n.label === label)
      const n = list[i]
      if (!n?.children?.length) break
      if (depthIndex < 0) depthIndex = i
      color = color ?? n.color
      list = n.children
    }
    return { list, base: depthIndex < 0 ? undefined : seriesColor(depthIndex, color) }
  }
  const build = () => {
    const { list, base } = current()
    const values = list.map(total)
    const sum = values.reduce((s, v) => s + v, 0) || 1
    const boxes = squarify(values, { x: 0, y: 0, w: RATIO, h: 1 })
    const max = Math.max(...values, 1)
    const tiles = list.map((n, i) => {
      const b = boxes[i]
      const share = values[i] / sum
      const color = base ? `color-mix(in oklab, ${n.color ?? base} ${Math.round(45 + (values[i] / max) * 55)}%, var(--us-raised))` : seriesColor(i, n.color)
      return {
        id: [...path, n.label].join('/'),
        label: n.label,
        value: fmt(values[i]),
        share: `${Math.round(share * 1000) / 10}%`,
        x: `${(b.x / RATIO) * 100}%`,
        y: `${b.y * 100}%`,
        w: `${(b.w / RATIO) * 100}%`,
        h: `${b.h * 100}%`,
        color,
        open: !!n.children?.length,
        count: n.children?.length ? `${n.children.length} inside` : '',
        size: Math.min(b.w, b.h) >= 0.45 ? 'lg' : Math.min(b.w, b.h) >= 0.24 ? 'md' : Math.min(b.w, b.h) >= 0.1 ? 'sm' : 'xs',
        index: i,
        active: i === active,
        dim: active >= 0 && i !== active,
        aria: `${n.label}: ${fmt(values[i])}, ${Math.round(share * 100)}%${n.children?.length ? `, ${n.children.length} inside, press Enter to open` : ''}`,
      }
    })
    const crumbs = [{ id: '', label: rootLabel, depth: 0, last: !path.length }, ...path.map((p, i) => ({ id: path.slice(0, i + 1).join('/'), label: p, depth: i + 1, last: i === path.length - 1 }))]
    const hit = tiles[active]
    return {
      tiles,
      crumbs,
      shown,
      depth: path.length,
      total: fmt(sum),
      tip: hit ? { label: hit.label, value: hit.value, share: hit.share, count: hit.count, x: `calc(${hit.x} + ${hit.w} / 2)`, y: `calc(${hit.y} + ${hit.h} / 2)` } : null,
      summary: `${crumbs.map((c) => c.label).join(', ')}: ${tiles.map((t) => `${t.label} ${t.value}`).join(', ')}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }
  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector('[data-slot="treemap-chart-plot"]') as HTMLElement | null
      const pick = (fx: number, fy: number) => {
        const tiles = s.getState().tiles
        return tiles.findIndex((t) => {
          const [x, y, w, h] = [t.x, t.y, t.w, t.h].map((v) => parseFloat(v) / 100)
          return fx >= x && fx <= x + w && fy >= y && fy <= y + h
        })
      }
      stops.push(navigate(plot, { count: () => s.getState().tiles.length, active: () => active, set: setActive, pick }))
      const key = (e: KeyboardEvent) => {
        if (e.key === 'Enter' && active >= 0) api.open(active)
        else if (e.key === 'Backspace' && path.length) api.up(path.length - 1)
        else return
        e.preventDefault()
      }
      plot?.addEventListener('keydown', key)
      stops.push(() => plot?.removeEventListener('keydown', key))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        shown = true
        refresh()
      })))
    },
    /** Opens the tile at `index` when it has children. */
    open(index: number) {
      const t = current().list[index]
      if (!t?.children?.length) return
      path = [...path, t.label]
      active = -1
      refresh()
    },
    /** Goes back up to `depth` (0 is the root). */
    up(depth: number) {
      path = path.slice(0, Math.max(0, depth))
      active = -1
      refresh()
    },
    highlight: setActive,
    setData(v: TreemapNode[]) {
      data = v ?? []
      path = []
      active = -1
      refresh()
    },
    setLabel(v: string | undefined) {
      rootLabel = v ?? 'All'
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
