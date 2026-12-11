// Transform box, after react-moveable: shapes, text and images on a board that you select and
// then move, resize from any of eight handles and rotate from the handle above. Moving snaps to
// the other items' edges and centres and to the board's, drawing a guide where it snaps;
// resizing keeps the opposite side still (Shift keeps the proportions) and works on turned
// items too; rotating snaps to 15° steps with Shift and to square angles on its own. A badge
// shows the size or angle while you work. Arrow keys nudge, Delete removes, D duplicates.
import { bindDrag } from '@ui-sdk/core'
import { store } from '../store'

export interface BoardItem {
  id: string
  x: number
  y: number
  w: number
  h: number
  rotate?: number
  kind?: 'rect' | 'ellipse' | 'text' | 'image'
  label?: string
  color?: string
  /** For `image`. */
  src?: string
}
type Options = {
  items: BoardItem[]
  /** Turn off snapping to other items and the board (Alt does it for one drag). */
  disableSnap?: boolean
  onChange?: (e: { items: BoardItem[] }) => void
  onSelect?: (e: { id: string | null }) => void
}

const HANDLES = [
  { id: 'nw', hx: -1, hy: -1 }, { id: 'n', hx: 0, hy: -1 }, { id: 'ne', hx: 1, hy: -1 }, { id: 'e', hx: 1, hy: 0 },
  { id: 'se', hx: 1, hy: 1 }, { id: 's', hx: 0, hy: 1 }, { id: 'sw', hx: -1, hy: 1 }, { id: 'w', hx: -1, hy: 0 },
]
const MIN = 16
const SNAP = 6
const rad = (d: number) => (d * Math.PI) / 180
const rot = (x: number, y: number, d: number) => {
  const c = Math.cos(rad(d))
  const s = Math.sin(rad(d))
  return { x: x * c - y * s, y: x * s + y * c }
}
/** The axis-aligned box around a (turned) item. */
const aabb = (i: BoardItem) => {
  const a = rad(i.rotate ?? 0)
  const w = Math.abs(i.w * Math.cos(a)) + Math.abs(i.h * Math.sin(a))
  const h = Math.abs(i.w * Math.sin(a)) + Math.abs(i.h * Math.cos(a))
  const cx = i.x + i.w / 2
  const cy = i.y + i.h / 2
  return { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2, cx, cy }
}
let ids = 0

export function createTransformBox(options: Options) {
  let opts = options
  let items: BoardItem[] = (options.items ?? []).map((i) => ({ ...i }))
  let selected: string | null = null
  let mode: '' | 'move' | 'resize' | 'rotate' = ''
  let guides: { id: string; axis: 'x' | 'y'; at: number; from: number; to: number }[] = []
  let board = { w: 0, h: 0 }
  let stops: (() => void)[] = []

  const build = () => {
    const sel = items.find((i) => i.id === selected)
    return {
      items: items.map((i, n) => ({
        id: i.id,
        kind: i.kind ?? 'rect',
        label: i.label ?? '',
        src: i.src ?? '',
        color: i.color ?? '',
        x: `${i.x}px`,
        y: `${i.y}px`,
        w: `${i.w}px`,
        h: `${i.h}px`,
        rotate: `${i.rotate ?? 0}deg`,
        selected: i.id === selected,
        z: String(n + 1),
        aria: `${i.label || i.kind || 'Item'}, ${Math.round(i.w)} by ${Math.round(i.h)}${i.rotate ? `, turned ${Math.round(i.rotate)}°` : ''}`,
      })),
      selection: sel ? { x: `${sel.x}px`, y: `${sel.y}px`, w: `${sel.w}px`, h: `${sel.h}px`, rotate: `${sel.rotate ?? 0}deg`, counter: `${-(sel.rotate ?? 0)}deg` } : null,
      handles: HANDLES.map((h) => ({ id: h.id, cursor: cursorFor(h.hx, h.hy, sel?.rotate ?? 0) })),
      guides: guides.map((g) => ({ ...g, pos: `${g.at}px`, start: `${g.from}px`, size: `${g.to - g.from}px` })),
      badge: sel && mode ? (mode === 'rotate' ? `${Math.round((((sel.rotate ?? 0) % 360) + 360) % 360)}°` : mode === 'resize' ? `${Math.round(sel.w)} × ${Math.round(sel.h)}` : `${Math.round(sel.x)}, ${Math.round(sel.y)}`) : '',
      mode,
      hasSelection: !!sel,
      summary: `Board with ${items.length} items${sel ? `; ${sel.label || sel.kind || 'an item'} selected` : ''}.`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const changed = () => opts.onChange?.({ items: items.map((i) => ({ ...i })) })
  const select = (id: string | null) => {
    if (id === selected) return
    selected = id
    refresh()
    opts.onSelect?.({ id })
  }
  const update = (id: string, patch: Partial<BoardItem>) => {
    items = items.map((i) => (i.id === id ? { ...i, ...patch } : i))
  }

  /** Snaps a moving item's box to the other items and the board; returns the nudge and guides. */
  const snapMove = (it: BoardItem) => {
    guides = []
    if (opts.disableSnap) return { dx: 0, dy: 0 }
    const me = aabb(it)
    const others = items.filter((i) => i.id !== it.id).map(aabb)
    const xs = [0, board.w / 2, board.w, ...others.flatMap((o) => [o.l, o.cx, o.r])]
    const ys = [0, board.h / 2, board.h, ...others.flatMap((o) => [o.t, o.cy, o.b])]
    const best = (mine: number[], cands: number[]) => {
      let d = SNAP + 1
      let at = 0
      for (const m of mine) for (const c of cands) if (Math.abs(c - m) < Math.abs(d)) {
        d = c - m
        at = c
      }
      return Math.abs(d) <= SNAP ? { d, at } : null
    }
    const bx = best([me.l, me.cx, me.r], xs)
    const by = best([me.t, me.cy, me.b], ys)
    const dx = bx?.d ?? 0
    const dy = by?.d ?? 0
    // Guides run along the snapped line, across this item and whatever it lines up with.
    if (bx) {
      const lined = others.filter((o) => [o.l, o.cx, o.r].some((v) => Math.abs(v - bx.at) < 0.5))
      const span = [me.t + dy, me.b + dy, ...lined.flatMap((o) => [o.t, o.b])]
      guides.push({ id: 'gx', axis: 'x', at: bx.at, from: lined.length ? Math.min(...span) : 0, to: lined.length ? Math.max(...span) : board.h })
    }
    if (by) {
      const lined = others.filter((o) => [o.t, o.cy, o.b].some((v) => Math.abs(v - by.at) < 0.5))
      const span = [me.l + dx, me.r + dx, ...lined.flatMap((o) => [o.l, o.r])]
      guides.push({ id: 'gy', axis: 'y', at: by.at, from: lined.length ? Math.min(...span) : 0, to: lined.length ? Math.max(...span) : board.w })
    }
    return { dx, dy }
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const boardEl = el?.querySelector<HTMLElement>('[data-slot="transform-box-board"]')
      if (!el || !boardEl) return
      const measure = () => {
        board = { w: boardEl.clientWidth, h: boardEl.clientHeight }
      }
      measure()
      const ro = new ResizeObserver(measure)
      ro.observe(boardEl)
      const local = (cx: number, cy: number) => {
        const r = boardEl.getBoundingClientRect()
        return { x: cx - r.left, y: cy - r.top }
      }
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return
        const t = e.target as HTMLElement
        if (t.closest('[data-slot="transform-box-toolbar"]')) return
        const handle = t.closest<HTMLElement>('[data-slot="transform-box-handle"]')?.dataset.handle
        const rotateHandle = t.closest('[data-slot="transform-box-rotate"]')
        const itemEl = t.closest<HTMLElement>('[data-slot="transform-box-item"]')
        const inFrame = t.closest('[data-slot="transform-box-frame"]')
        boardEl.focus({ preventScroll: true })
        if (!handle && !rotateHandle && !itemEl && !inFrame) {
          select(null)
          return
        }
        const id = itemEl?.dataset.id ?? selected
        if (!id) return
        e.preventDefault()
        select(id)
        const it0 = items.find((i) => i.id === id)!
        const p0 = local(e.clientX, e.clientY)
        const c0 = { x: it0.x + it0.w / 2, y: it0.y + it0.h / 2 }
        const angle0 = it0.rotate ?? 0
        let moved = false
        if (rotateHandle) {
          mode = 'rotate'
          const start = Math.atan2(p0.y - c0.y, p0.x - c0.x)
          stops.push(bindDrag(boardEl, e, {
            onMove: (m) => {
              moved = true
              const p = local(m.x, m.y)
              let a = angle0 + ((Math.atan2(p.y - c0.y, p.x - c0.x) - start) * 180) / Math.PI
              a = ((a % 360) + 360) % 360
              if (m.event.shiftKey) a = Math.round(a / 15) * 15
              else for (const q of [0, 90, 180, 270, 360]) if (Math.abs(a - q) < 4) a = q
              update(id, { rotate: a % 360 })
              refresh()
            },
            onEnd: () => {
              mode = ''
              refresh()
              if (moved) changed()
            },
          }))
          refresh()
          return
        }
        if (handle) {
          mode = 'resize'
          const h = HANDLES.find((x) => x.id === handle)!
          // The opposite edge or corner stays where it is.
          const off = rot((-h.hx * it0.w) / 2, (-h.hy * it0.h) / 2, angle0)
          const anchor = { x: c0.x + off.x, y: c0.y + off.y }
          const ratio = it0.w / it0.h
          stops.push(bindDrag(boardEl, e, {
            onMove: (m) => {
              moved = true
              const p = local(m.x, m.y)
              const v = rot(p.x - anchor.x, p.y - anchor.y, -angle0)
              let w = h.hx ? Math.max(MIN, h.hx * v.x) : it0.w
              let ht = h.hy ? Math.max(MIN, h.hy * v.y) : it0.h
              if (m.event.shiftKey || it0.kind === 'image') {
                if (h.hx && h.hy) {
                  if (w / ratio > ht) ht = w / ratio
                  else w = ht * ratio
                } else if (h.hx) ht = w / ratio
                else w = ht * ratio
              }
              const o = rot((h.hx * w) / 2, (h.hy * ht) / 2, angle0)
              const center = { x: anchor.x + o.x, y: anchor.y + o.y }
              update(id, { x: center.x - w / 2, y: center.y - ht / 2, w, h: ht })
              refresh()
            },
            onEnd: () => {
              mode = ''
              refresh()
              if (moved) changed()
            },
          }))
          refresh()
          return
        }
        mode = 'move'
        stops.push(bindDrag(boardEl, e, {
          threshold: 2,
          onMove: (m) => {
            moved = true
            const p = local(m.x, m.y)
            const raw = { ...it0, x: it0.x + p.x - p0.x, y: it0.y + p.y - p0.y }
            const snap = m.event.altKey ? (guides = [], { dx: 0, dy: 0 }) : snapMove(raw)
            update(id, { x: raw.x + snap.dx, y: raw.y + snap.dy })
            refresh()
          },
          onEnd: () => {
            mode = ''
            guides = []
            refresh()
            if (moved) changed()
          },
        }))
        refresh()
      }
      const key = (e: KeyboardEvent) => {
        if (!selected) return
        const d = e.shiftKey ? 10 : 1
        const moves: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }
        const it = items.find((i) => i.id === selected)!
        if (moves[e.key]) {
          update(it.id, { x: it.x + moves[e.key][0], y: it.y + moves[e.key][1] })
          refresh()
          changed()
        } else if (e.key === 'Delete' || e.key === 'Backspace') api.remove()
        else if (e.key === 'Escape') select(null)
        else if (e.key.toLowerCase() === 'd' && !e.metaKey && !e.ctrlKey) api.duplicate()
        else if (e.key === '[' || e.key === ']') {
          update(it.id, { rotate: (((it.rotate ?? 0) + (e.key === ']' ? 15 : -15)) % 360 + 360) % 360 })
          refresh()
          changed()
        } else return
        e.preventDefault()
      }
      // Tab moves the selection through the items.
      const focusItem = (e: FocusEvent) => {
        const t = e.target as HTMLElement
        if (t.dataset?.slot === 'transform-box-item') select(t.dataset.id!)
      }
      el.addEventListener('pointerdown', down)
      el.addEventListener('keydown', key)
      el.addEventListener('focusin', focusItem)
      stops.push(() => {
        ro.disconnect()
        el.removeEventListener('pointerdown', down)
        el.removeEventListener('keydown', key)
        el.removeEventListener('focusin', focusItem)
      })
    },
    select,
    /** Removes the selected item. */
    remove() {
      if (!selected) return
      items = items.filter((i) => i.id !== selected)
      select(null)
      refresh()
      changed()
    },
    /** Copies the selected item, a little down and to the right, and selects the copy. */
    duplicate() {
      const it = items.find((i) => i.id === selected)
      if (!it) return
      const copy = { ...it, id: `${it.id}-copy-${++ids}`, x: it.x + 20, y: it.y + 20 }
      items = [...items, copy]
      selected = copy.id
      refresh()
      changed()
      opts.onSelect?.({ id: copy.id })
    },
    /** Brings the selected item in front of the others. */
    bringToFront() {
      const it = items.find((i) => i.id === selected)
      if (!it) return
      items = [...items.filter((i) => i.id !== it.id), it]
      refresh()
      changed()
    },
    setItems(v: BoardItem[]) {
      items = (v ?? []).map((i) => ({ ...i }))
      if (selected && !items.some((i) => i.id === selected)) selected = null
      refresh()
    },
    setDisableSnap(v: boolean | undefined) {
      opts = { ...opts, disableSnap: !!v }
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

/** The resize cursor for a handle, turned with the item. */
function cursorFor(hx: number, hy: number, angle: number) {
  const a = (((Math.atan2(hy, hx) * 180) / Math.PI + angle) % 180 + 180) % 180
  const names = ['ew-resize', 'nwse-resize', 'ns-resize', 'nesw-resize']
  return names[Math.round(a / 45) % 4]
}
