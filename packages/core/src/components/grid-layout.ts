// Grid layout, after react-grid-layout: tiles on a column grid that you drag by their header
// and resize from their corner. While you drag, a placeholder shows where the tile will land,
// the tiles in the way move aside, and everything floats up to fill the gaps; on release the
// tile settles into place with a spring. Arrow keys move the focused tile, Shift + arrows
// resize it.
import { bindDrag } from '@ui-sdk/core'
import { store } from '../store'

export interface GridItem {
  id: string
  x: number
  y: number
  w: number
  h: number
  title: string
  description?: string
  /** A large figure in the tile. */
  value?: string
  color?: string
  minW?: number
  minH?: number
  maxW?: number
  maxH?: number
  /** Can't be moved or resized, and others flow around it. */
  static?: boolean
}
type Cell = { id: string; x: number; y: number; w: number; h: number; static?: boolean }
type Options = {
  items: GridItem[]
  cols?: number
  rowHeight?: number
  gap?: number
  onLayoutChange?: (e: { items: GridItem[] }) => void
}

const hits = (a: Cell, b: Cell) => a.id !== b.id && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

/** Floats every tile up as far as it goes, the moving tile first among equals, and pushes down
 *  what it lands on. Static tiles stay where they are. */
export function compact(cells: Cell[], moving?: string): Cell[] {
  const placed: Cell[] = cells.filter((c) => c.static).map((c) => ({ ...c }))
  const order = cells.filter((c) => !c.static).sort((a, b) => a.y - b.y || (a.id === moving ? -1 : b.id === moving ? 1 : a.x - b.x))
  for (const c0 of order) {
    const c = { ...c0 }
    while (c.y > 0 && !placed.some((p) => hits({ ...c, y: c.y - 1 }, p))) c.y--
    let hit = placed.find((p) => hits(c, p))
    while (hit) {
      c.y = hit.y + hit.h
      hit = placed.find((p) => hits(c, p))
    }
    placed.push(c)
  }
  return cells.map((c) => placed.find((p) => p.id === c.id)!)
}

export function createGridLayout(options: Options) {
  let opts = options
  let items: GridItem[] = (options.items ?? []).map((i) => ({ ...i }))
  let layout: Cell[] = compact(items.map(({ id, x, y, w, h, static: st }) => ({ id, x, y, w, h, static: st })))
  let active: { id: string; mode: 'move' | 'resize'; dx: number; dy: number; pw: number; ph: number } | null = null
  let preview: Cell[] | null = null
  let settling = ''
  let width = 0
  let stops: (() => void)[] = []
  const cols = () => opts.cols ?? 12
  const row = () => opts.rowHeight ?? 72
  const gap = () => opts.gap ?? 12
  const colW = () => (width - gap() * (cols() - 1)) / cols()
  const item = (id: string) => items.find((i) => i.id === id)!

  const build = () => {
    const shown = preview ?? layout
    const rows = Math.max(1, ...shown.map((c) => c.y + c.h))
    const a = active
    const target = a ? shown.find((c) => c.id === a.id) : undefined
    return {
      col: `${Math.max(0, colW())}px`,
      height: `${rows * row() + (rows - 1) * gap()}px`,
      cols: String(cols()),
      row: `${row()}px`,
      gap: `${gap()}px`,
      tiles: items.map((it, i) => {
        const moving = a?.id === it.id
        // The tile in hand follows the pointer from where it started; the placeholder shows its cell.
        const c = (moving ? layout : shown).find((x) => x.id === it.id) ?? { x: it.x, y: it.y, w: it.w, h: it.h }
        return {
          id: it.id,
          title: it.title,
          description: it.description ?? '',
          value: it.value ?? '',
          color: it.color ?? '',
          x: String(c.x),
          y: String(c.y),
          w: String(c.w),
          h: String(c.h),
          dx: moving && a.mode === 'move' ? `${a.dx}px` : '0px',
          dy: moving && a.mode === 'move' ? `${a.dy}px` : '0px',
          pw: moving && a.mode === 'resize' ? `${a.pw}px` : '',
          ph: moving && a.mode === 'resize' ? `${a.ph}px` : '',
          moving,
          mode: moving ? a.mode : '',
          settling: settling === it.id,
          locked: !!it.static,
          index: i,
          aria: `${it.title}, ${c.w} by ${c.h} at column ${c.x + 1}, row ${c.y + 1}${it.static ? ', fixed' : ''}`,
        }
      }),
      placeholder: target ? { x: String(target.x), y: String(target.y), w: String(target.w), h: String(target.h) } : null,
      dragging: a?.mode ?? '',
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const commit = (next: Cell[]) => {
    layout = next
    items = items.map((it) => {
      const c = next.find((x) => x.id === it.id)!
      return { ...it, x: c.x, y: c.y, w: c.w, h: c.h }
    })
    opts.onLayoutChange?.({ items: items.map((i) => ({ ...i })) })
  }
  const place = (id: string, cell: Partial<Cell>) => compact(layout.map((c) => (c.id === id ? { ...c, ...cell } : c)), id)
  const clampCell = (it: GridItem, c: Cell): Cell => {
    const w = Math.max(it.minW ?? 1, Math.min(it.maxW ?? cols(), c.w, cols()))
    const h = Math.max(it.minH ?? 1, Math.min(it.maxH ?? 99, c.h))
    return { ...c, w, h, x: Math.max(0, Math.min(cols() - w, c.x)), y: Math.max(0, c.y) }
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const grid = el?.querySelector<HTMLElement>('[data-slot="grid-layout-board"]') ?? el
      if (!el || !grid) return
      const ro = new ResizeObserver(() => {
        if (width === grid.clientWidth) return
        width = grid.clientWidth
        refresh()
      })
      ro.observe(grid)
      width = grid.clientWidth
      refresh()
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return
        const t = e.target as HTMLElement
        const tile = t.closest<HTMLElement>('[data-slot="grid-layout-item"]')
        if (!tile) return
        const resize = !!t.closest('[data-slot="grid-layout-resize"]')
        const handle = !!t.closest('[data-slot="grid-layout-handle"]')
        if (!resize && !handle) return
        const it = item(tile.dataset.id!)
        if (!it || it.static) return
        e.preventDefault()
        tile.focus({ preventScroll: true })
        width = grid.clientWidth
        const start = layout.find((c) => c.id === it.id)!
        const step = { x: colW() + gap(), y: row() + gap() }
        const startW = start.w * colW() + (start.w - 1) * gap()
        const startH = start.h * row() + (start.h - 1) * gap()
        active = { id: it.id, mode: resize ? 'resize' : 'move', dx: 0, dy: 0, pw: startW, ph: startH }
        preview = layout
        refresh()
        stops.push(bindDrag(grid, e, {
          onMove: (m) => {
            if (!active) return
            const dx = m.x - e.clientX
            const dy = m.y - e.clientY
            let cell: Cell
            if (active.mode === 'move') {
              active = { ...active, dx, dy }
              cell = clampCell(it, { ...start, x: Math.round(start.x + dx / step.x), y: Math.round(start.y + dy / step.y) })
            } else {
              const pw = Math.max(colW(), Math.min(startW + dx, width - start.x * step.x))
              const ph = Math.max(row(), startH + dy)
              active = { ...active, pw, ph }
              cell = clampCell(it, { ...start, w: Math.round((pw + gap()) / step.x), h: Math.round((ph + gap()) / step.y) })
            }
            preview = place(it.id, cell)
            refresh()
          },
          onEnd: () => {
            const next = preview ?? layout
            active = null
            preview = null
            // The tile springs from where it was let go to its cell.
            settling = it.id
            commit(next)
            refresh()
            setTimeout(() => {
              if (settling === it.id) {
                settling = ''
                refresh()
              }
            }, 450)
          },
        }))
      }
      const key = (e: KeyboardEvent) => {
        const tile = (e.target as HTMLElement).closest<HTMLElement>('[data-slot="grid-layout-item"]')
        if (!tile || (e.target as HTMLElement) !== tile) return
        const it = item(tile.dataset.id!)
        const c = layout.find((x) => x.id === it?.id)
        if (!it || !c || it.static) return
        const d: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
        const v = d[e.key]
        if (!v) return
        e.preventDefault()
        const cell = e.shiftKey ? clampCell(it, { ...c, w: c.w + v[0], h: c.h + v[1] }) : clampCell(it, { ...c, x: c.x + v[0], y: c.y + v[1] })
        commit(place(it.id, cell))
        refresh()
      }
      el.addEventListener('pointerdown', down)
      el.addEventListener('keydown', key)
      stops.push(() => {
        ro.disconnect()
        el.removeEventListener('pointerdown', down)
        el.removeEventListener('keydown', key)
      })
    },
    setItems(v: GridItem[]) {
      items = (v ?? []).map((i) => ({ ...i }))
      layout = compact(items.map(({ id, x, y, w, h, static: st }) => ({ id, x, y, w, h, static: st })))
      refresh()
    },
    setCols(v: number | undefined) {
      opts = { ...opts, cols: v }
      layout = compact(layout.map((c) => ({ ...c, w: Math.min(c.w, cols()), x: Math.min(c.x, cols() - Math.min(c.w, cols())) })))
      refresh()
    },
    setRowHeight(v: number | undefined) {
      opts = { ...opts, rowHeight: v }
      refresh()
    },
    setGap(v: number | undefined) {
      opts = { ...opts, gap: v }
      refresh()
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
