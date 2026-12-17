// Sketch canvas, after react-sketch-canvas: draw freehand with a pen or a highlighter, rub out
// whole strokes with the eraser, pick a colour and a size, undo and redo every change, clear the
// page and download it as a PNG. Strokes are smoothed as you draw (each point eases toward the
// pointer), the brush shows as a ring under the pointer, and a pen's pressure thickens the line.
import { bindDrag } from '@ui-sdk/core'
import { store } from '../store'

export type SketchTool = 'pen' | 'highlighter' | 'eraser'
export interface SketchStroke { id: string; tool: 'pen' | 'highlighter'; color: string; size: number; points: [number, number, number?][] }
type Options = {
  strokes?: SketchStroke[]
  colors?: string[]
  sizes?: number[]
  /** The background to export on; the page's own background when left out. */
  background?: string
  onChange?: (e: { strokes: SketchStroke[] }) => void
}

const COLORS = ['var(--ui-foreground)', 'var(--us-chart-1)', 'var(--us-chart-3)', 'var(--us-chart-2)', 'var(--us-chart-5)', 'var(--us-chart-4)']
const SIZES = [2, 4, 8, 14]

/** A smooth path through the points: quadratic curves through each pair's midpoint. */
export function strokePath(points: [number, number, number?][]) {
  if (!points.length) return ''
  const [x0, y0] = points[0]
  if (points.length === 1) return `M${x0},${y0} l0.01,0`
  let d = `M${x0.toFixed(1)},${y0.toFixed(1)}`
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i]
    const [nx, ny] = points[i + 1]
    d += ` Q${x.toFixed(1)},${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)},${((y + ny) / 2).toFixed(1)}`
  }
  const [lx, ly] = points[points.length - 1]
  return `${d} L${lx.toFixed(1)},${ly.toFixed(1)}`
}

const distToSegment = (px: number, py: number, ax: number, ay: number, bx: number, by: number) => {
  const dx = bx - ax
  const dy = by - ay
  const len = dx * dx + dy * dy
  const t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy))
}

let ids = 0

export function createSketchCanvas(options: Options = {}) {
  let opts = options
  let strokes: SketchStroke[] = (options.strokes ?? []).map((s) => ({ ...s }))
  let colors = options.colors?.length ? options.colors : COLORS
  let sizes = options.sizes?.length ? options.sizes : SIZES
  let tool: SketchTool = 'pen'
  let color = colors[0]
  let size = sizes[1] ?? sizes[0]
  let live: SketchStroke | null = null
  let erasing = new Set<string>()
  let cursor: { x: number; y: number } | null = null
  const undo: SketchStroke[][] = []
  const redo: SketchStroke[][] = []
  let stops: (() => void)[] = []
  let surface: HTMLElement | null = null

  const widthOf = (s: { tool: string; size: number }) => (s.tool === 'highlighter' ? s.size * 3 : s.size)
  const build = () => ({
    strokes: strokes.map((s) => ({ id: s.id, d: strokePath(s.points), color: s.color, width: String(widthOf(s)), tool: s.tool, fading: erasing.has(s.id) })),
    live: live ? { d: strokePath(live.points), color: live.color, width: String(widthOf(live)), tool: live.tool } : null,
    tool,
    colorPick: color, sizePick: String(size),
    tools: (['pen', 'highlighter', 'eraser'] as const).map((t) => ({ id: t, label: t[0].toUpperCase() + t.slice(1), on: t === tool })),
    colors: colors.map((c, i) => ({ id: `${i}`, value: c, on: c === color, label: `Colour ${i + 1}` })),
    sizes: sizes.map((v) => ({ id: `${v}`, value: v, dot: `${Math.min(18, v + 2)}px`, on: v === size, label: `${v} px` })),
    color,
    cursor: cursor ? { x: `${cursor.x}px`, y: `${cursor.y}px`, size: `${tool === 'eraser' ? Math.max(14, size * 2.5) : widthOf({ tool, size })}px` } : null,
    canUndo: undo.length > 0,
    canRedo: redo.length > 0,
    empty: !strokes.length && !live,
    summary: strokes.length ? `A sketch of ${strokes.length} stroke${strokes.length > 1 ? 's' : ''}.` : 'An empty sketch.',
  })
  const s = store(build())
  const refresh = () => s.set(build())
  const commit = (next: SketchStroke[]) => {
    undo.push(strokes)
    if (undo.length > 200) undo.shift()
    redo.length = 0
    strokes = next
    refresh()
    opts.onChange?.({ strokes: strokes.map((x) => ({ ...x, points: [...x.points] })) })
  }
  const local = (cx: number, cy: number) => {
    const r = surface!.getBoundingClientRect()
    return { x: cx - r.left, y: cy - r.top }
  }
  const eraseAt = (x: number, y: number) => {
    const reach = Math.max(7, size * 1.25)
    for (const st of strokes) {
      if (erasing.has(st.id)) continue
      const half = widthOf(st) / 2 + reach
      const p = st.points
      for (let i = 0; i < p.length; i++) {
        const a = p[i]
        const b = p[i + 1] ?? a
        if (distToSegment(x, y, a[0], a[1], b[0], b[1]) <= half) {
          erasing.add(st.id)
          break
        }
      }
    }
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      surface = el?.querySelector<HTMLElement>('[data-slot="sketch-canvas-surface"]') ?? null
      if (!surface) return
      const sf = surface
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return
        e.preventDefault()
        sf.focus({ preventScroll: true })
        const p = local(e.clientX, e.clientY)
        cursor = p
        if (tool === 'eraser') {
          erasing = new Set()
          eraseAt(p.x, p.y)
          refresh()
          stops.push(bindDrag(sf, e, {
            onMove: (m) => {
              const q = local(m.x, m.y)
              cursor = q
              eraseAt(q.x, q.y)
              refresh()
            },
            onEnd: () => {
              const gone = erasing
              erasing = new Set()
              if (gone.size) commit(strokes.filter((x) => !gone.has(x.id)))
              else refresh()
            },
          }))
          return
        }
        const pressure = e.pointerType === 'pen' ? e.pressure : undefined
        live = { id: `s${++ids}`, tool, color, size: pressure ? Math.max(1, size * (0.5 + pressure)) : size, points: [[p.x, p.y]] }
        refresh()
        // Each point eases toward the pointer (a little lag smooths a shaky hand).
        let sx = p.x
        let sy = p.y
        stops.push(bindDrag(sf, e, {
          onMove: (m) => {
            if (!live) return
            const q = local(m.x, m.y)
            cursor = q
            sx += (q.x - sx) * 0.55
            sy += (q.y - sy) * 0.55
            const last = live.points[live.points.length - 1]
            if (Math.hypot(sx - last[0], sy - last[1]) < 1.5) return refresh()
            live = { ...live, points: [...live.points, [sx, sy]] }
            refresh()
          },
          onEnd: (end) => {
            if (!live) return
            const q = local(end.clientX, end.clientY)
            const done = { ...live, points: [...live.points, [q.x, q.y] as [number, number]] }
            live = null
            commit([...strokes, done])
          },
        }))
      }
      const move = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return
        cursor = local(e.clientX, e.clientY)
        refresh()
      }
      const leave = () => {
        if (live) return
        cursor = null
        refresh()
      }
      const key = (e: KeyboardEvent) => {
        const mod = e.metaKey || e.ctrlKey
        const k = e.key.toLowerCase()
        if (mod && k === 'z') e.shiftKey ? api.redo() : api.undo()
        else if (mod && k === 'y') api.redo()
        else if (!mod && k === 'p') api.setTool('pen')
        else if (!mod && k === 'h') api.setTool('highlighter')
        else if (!mod && k === 'e') api.setTool('eraser')
        else if (!mod && (k === '[' || k === ']')) {
          const i = sizes.indexOf(size)
          api.setSize(sizes[Math.max(0, Math.min(sizes.length - 1, i + (k === ']' ? 1 : -1)))])
        } else return
        e.preventDefault()
      }
      sf.addEventListener('pointerdown', down)
      sf.addEventListener('pointermove', move)
      sf.addEventListener('pointerleave', leave)
      el!.addEventListener('keydown', key)
      stops.push(() => {
        sf.removeEventListener('pointerdown', down)
        sf.removeEventListener('pointermove', move)
        sf.removeEventListener('pointerleave', leave)
        el!.removeEventListener('keydown', key)
      })
    },
    setTool(t: SketchTool) {
      tool = t
      refresh()
    },
    setColor(c: string) {
      color = c
      if (tool === 'eraser') tool = 'pen'
      refresh()
    },
    setSize(v: number | string) {
      size = Number(v)
      refresh()
    },
    undo() {
      const prev = undo.pop()
      if (!prev) return
      redo.push(strokes)
      strokes = prev
      refresh()
      opts.onChange?.({ strokes: strokes.map((x) => ({ ...x })) })
    },
    redo() {
      const next = redo.pop()
      if (!next) return
      undo.push(strokes)
      strokes = next
      refresh()
      opts.onChange?.({ strokes: strokes.map((x) => ({ ...x })) })
    },
    clear() {
      if (strokes.length) commit([])
    },
    /** The sketch as a PNG data URL, at twice its size. */
    async toPng(): Promise<string> {
      if (!surface) return ''
      const { width: w, height: h } = surface.getBoundingClientRect()
      // Colours may be CSS variables: resolve each against the page.
      const probe = document.createElement('i')
      surface.append(probe)
      const resolve = (c: string) => {
        probe.style.color = c
        return getComputedStyle(probe).color
      }
      const bg = opts.background ?? getComputedStyle(surface).backgroundColor
      const paths = strokes.map((st) => `<path d="${strokePath(st.points)}" fill="none" stroke="${resolve(st.color)}" stroke-width="${widthOf(st)}" stroke-linecap="round" stroke-linejoin="round"${st.tool === 'highlighter' ? ' stroke-opacity="0.35"' : ''}/>`).join('')
      probe.remove()
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${bg}"/>${paths}</svg>`
      const img = new Image()
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = w * 2
      canvas.height = h * 2
      canvas.getContext('2d')!.drawImage(img, 0, 0)
      return canvas.toDataURL('image/png')
    },
    /** Downloads the sketch as a PNG. */
    async download(name = 'sketch.png') {
      const url = await api.toPng()
      if (!url) return
      const a = document.createElement('a')
      a.href = url
      a.download = name
      a.click()
    },
    setStrokes(v: SketchStroke[] | undefined) {
      strokes = (v ?? []).map((x) => ({ ...x }))
      undo.length = 0
      redo.length = 0
      refresh()
    },
    setColors(v: string[] | undefined) {
      colors = v?.length ? v : COLORS
      if (!colors.includes(color)) color = colors[0]
      refresh()
    },
    setSizes(v: number[] | undefined) {
      sizes = v?.length ? v : SIZES
      if (!sizes.includes(size)) size = sizes[Math.min(1, sizes.length - 1)]
      refresh()
    },
    setBackground(v: string | undefined) {
      opts = { ...opts, background: v }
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
