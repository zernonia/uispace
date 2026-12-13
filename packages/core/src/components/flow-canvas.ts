// Flow canvas: a node-based editor in the spirit of React Flow. Nodes sit on an infinite pane
// you pan by dragging and zoom with the wheel, a pinch or a double-click. Drag nodes (all the
// selected ones move together, snapping to the grid if asked), draw a box with Shift to select
// several, and drag from a handle to another node's handle to connect them: the line follows the
// pointer and snaps to the nearest handle. Edges are bezier, smooth step, step or straight, can
// be animated, labelled and end in an arrow. Backspace deletes what is selected, the arrow keys
// nudge it. Controls zoom, fit the view and lock the canvas; a minimap shows where you are and
// pans when you drag on it. Everything moves with springs: fit view glides, new edges draw
// themselves in.
import { bindDrag } from '@ui-sdk/core'
import { animate } from 'animejs'
import { store } from '../store'
import { chartId, reducedMotion } from './chart-kit'

export type FlowSide = 'top' | 'right' | 'bottom' | 'left'
export interface FlowNode {
  id: string
  position: { x: number; y: number }
  label: string
  /** `input` has only a source handle, `output` only a target handle; `default` has both. */
  type?: 'default' | 'input' | 'output'
  description?: string
  /** A short glyph or emoji shown before the label. */
  icon?: string
  /** An accent colour for the node (any CSS colour). */
  color?: string
  sourcePosition?: FlowSide
  targetPosition?: FlowSide
  selected?: boolean
  draggable?: boolean
  /** Fixed width in px; otherwise the node sizes to its content (at least 150px). */
  width?: number
}
export interface FlowEdge {
  id: string
  source: string
  target: string
  type?: 'bezier' | 'smoothstep' | 'step' | 'straight'
  label?: string
  animated?: boolean
  /** An arrow at the target end. */
  markerEnd?: 'arrow' | 'arrowclosed'
  color?: string
  selected?: boolean
}
export interface FlowViewport { x: number; y: number; zoom: number }

type Options = {
  nodes: FlowNode[]
  edges: FlowEdge[]
  /** Fit every node in view on mount (and when nodes are added, until the view is moved). */
  fitView?: boolean
  background?: 'dots' | 'lines' | 'none'
  /** Distance between background marks, and the snap grid, in px. Default 20. */
  gap?: number
  snapToGrid?: boolean
  minZoom?: number
  maxZoom?: number
  /** Show the minimap (bottom right). */
  minimap?: boolean
  /** Show the zoom, fit and lock controls (bottom left). */
  controls?: boolean
  /** The type for edges drawn by the user. Default 'bezier'. */
  connectionType?: FlowEdge['type']
  /** The wheel pans instead of zooming (a pinch, or ctrl + wheel, still zooms). */
  panOnScroll?: boolean
  onNodesChange?: (e: { nodes: FlowNode[] }) => void
  onEdgesChange?: (e: { edges: FlowEdge[] }) => void
  onConnect?: (e: { source: string; target: string; edge: FlowEdge }) => void
  onSelectionChange?: (e: { nodes: string[]; edges: string[] }) => void
}

type Pt = { x: number; y: number }
const DIR: Record<FlowSide, Pt> = { top: { x: 0, y: -1 }, bottom: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } }
const MIN_W = 150
const MIN_H = 40

/** React Flow's bezier: control points pushed out from each handle along its side. */
function bezier(s: Pt, sSide: FlowSide, t: Pt, tSide: FlowSide, curvature = 0.25) {
  const control = (a: Pt, side: FlowSide, b: Pt) => {
    const d = DIR[side]
    const dist = d.x ? (b.x - a.x) * d.x : (b.y - a.y) * d.y
    const off = dist >= 0 ? 0.5 * dist : curvature * 25 * Math.sqrt(-dist)
    return { x: a.x + d.x * off, y: a.y + d.y * off }
  }
  const c1 = control(s, sSide, t)
  const c2 = control(t, tSide, s)
  const path = `M${s.x},${s.y} C${c1.x},${c1.y} ${c2.x},${c2.y} ${t.x},${t.y}`
  // The curve's middle (t = 0.5), for the label.
  const mid = { x: s.x * 0.125 + c1.x * 0.375 + c2.x * 0.375 + t.x * 0.125, y: s.y * 0.125 + c1.y * 0.375 + c2.y * 0.375 + t.y * 0.125 }
  return { path, mid }
}

/** Orthogonal routing out of each handle, with rounded (smooth step) or square (step) corners. */
function stepPath(s: Pt, sSide: FlowSide, t: Pt, tSide: FlowSide, radius: number) {
  const OFF = 20
  const ds = DIR[sSide]
  const dt = DIR[tSide]
  const a = { x: s.x + ds.x * OFF, y: s.y + ds.y * OFF }
  const b = { x: t.x + dt.x * OFF, y: t.y + dt.y * OFF }
  const pts: Pt[] = [s, a]
  if (ds.y) {
    // Leave vertically: meet halfway down, unless the target also faces sideways.
    if (dt.y) {
      const my = (a.y + b.y) / 2
      if ((ds.y > 0 && a.y <= b.y) || (ds.y < 0 && a.y >= b.y)) pts.push({ x: a.x, y: my }, { x: b.x, y: my })
      else {
        const mx = (a.x + b.x) / 2
        pts.push({ x: mx, y: a.y }, { x: mx, y: b.y })
      }
    } else pts.push({ x: a.x, y: b.y })
  } else if (dt.x) {
    const mx = (a.x + b.x) / 2
    if ((ds.x > 0 && a.x <= b.x) || (ds.x < 0 && a.x >= b.x)) pts.push({ x: mx, y: a.y }, { x: mx, y: b.y })
    else {
      const my = (a.y + b.y) / 2
      pts.push({ x: a.x, y: my }, { x: b.x, y: my })
    }
  } else pts.push({ x: b.x, y: a.y })
  pts.push(b, t)
  // Drop repeats and points on a straight run.
  const clean = pts.filter((p, i) => !i || Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y) > 0.01)
  const line = clean.filter((p, i) => {
    if (!i || i === clean.length - 1) return true
    const q = clean[i - 1]
    const r = clean[i + 1]
    return !((q.x === p.x && p.x === r.x) || (q.y === p.y && p.y === r.y))
  })
  let d = `M${line[0].x},${line[0].y}`
  for (let i = 1; i < line.length; i++) {
    const p = line[i]
    if (i === line.length - 1 || !radius) {
      d += ` L${p.x},${p.y}`
      continue
    }
    const q = line[i - 1]
    const r = line[i + 1]
    const r1 = Math.min(radius, Math.hypot(p.x - q.x, p.y - q.y) / 2, Math.hypot(r.x - p.x, r.y - p.y) / 2)
    const u = { x: Math.sign(p.x - q.x), y: Math.sign(p.y - q.y) }
    const v = { x: Math.sign(r.x - p.x), y: Math.sign(r.y - p.y) }
    d += ` L${p.x - u.x * r1},${p.y - u.y * r1} Q${p.x},${p.y} ${p.x + v.x * r1},${p.y + v.y * r1}`
  }
  // The label sits on the middle of the longest run.
  let best = 0
  let mid = { x: (s.x + t.x) / 2, y: (s.y + t.y) / 2 }
  for (let i = 1; i < line.length; i++) {
    const len = Math.hypot(line[i].x - line[i - 1].x, line[i].y - line[i - 1].y)
    if (len > best) {
      best = len
      mid = { x: (line[i].x + line[i - 1].x) / 2, y: (line[i].y + line[i - 1].y) / 2 }
    }
  }
  return { path: d, mid }
}

export function edgePath(type: FlowEdge['type'], s: Pt, sSide: FlowSide, t: Pt, tSide: FlowSide) {
  if (type === 'straight') return { path: `M${s.x},${s.y} L${t.x},${t.y}`, mid: { x: (s.x + t.x) / 2, y: (s.y + t.y) / 2 } }
  if (type === 'smoothstep') return stepPath(s, sSide, t, tSide, 8)
  if (type === 'step') return stepPath(s, sSide, t, tSide, 0)
  return bezier(s, sSide, t, tSide)
}

export function createFlowCanvas(options: Options) {
  let opts: Options = { background: 'dots', gap: 20, minZoom: 0.25, maxZoom: 2, connectionType: 'bezier', ...options }
  let nodes: FlowNode[] = (options.nodes ?? []).map((n) => ({ ...n }))
  let edges: FlowEdge[] = (options.edges ?? []).map((e) => ({ ...e }))
  const uid = chartId('us-flow')
  const sizes = new Map<string, { w: number; h: number }>()
  let vp: FlowViewport = { x: 0, y: 0, zoom: 1 }
  let pane = { w: 800, h: 500 }
  let locked = false
  let touched = false // the user moved the view: no more automatic fitting
  let dragging = ''
  let connection: { from: string; kind: 'source' | 'target'; side: FlowSide; at: Pt; to?: { node: string; side: FlowSide; at: Pt } } | null = null
  let box: { x0: number; y0: number; x1: number; y1: number } | null = null
  let fresh = new Set<string>()
  let stops: (() => void)[] = []
  let root: HTMLElement | undefined

  const size = (n: FlowNode) => sizes.get(n.id) ?? { w: n.width ?? MIN_W, h: MIN_H }
  const sides = (n: FlowNode) => ({ source: n.type === 'output' ? null : (n.sourcePosition ?? 'bottom'), target: n.type === 'input' ? null : (n.targetPosition ?? 'top') })
  const handleAt = (n: FlowNode, side: FlowSide): Pt => {
    const { w, h } = size(n)
    const { x, y } = n.position
    return side === 'top' ? { x: x + w / 2, y } : side === 'bottom' ? { x: x + w / 2, y: y + h } : side === 'left' ? { x, y: y + h / 2 } : { x: x + w, y: y + h / 2 }
  }
  const byId = (id: string) => nodes.find((n) => n.id === id)
  const bounds = (list = nodes) => {
    if (!list.length) return { x: 0, y: 0, w: 0, h: 0 }
    const xs = list.flatMap((n) => [n.position.x, n.position.x + size(n).w])
    const ys = list.flatMap((n) => [n.position.y, n.position.y + size(n).h])
    const x = Math.min(...xs)
    const y = Math.min(...ys)
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }
  }
  const clampZoom = (z: number) => Math.max(opts.minZoom ?? 0.25, Math.min(opts.maxZoom ?? 2, z))

  const build = () => {
    const z = vp.zoom
    const sel = nodes.filter((n) => n.selected).length + edges.filter((e) => e.selected).length
    const nodeList = nodes.map((n, i) => {
      const s = sides(n)
      return {
        id: n.id,
        label: n.label,
        description: n.description ?? '',
        icon: n.icon ?? '',
        type: n.type ?? 'default',
        color: n.color ?? '',
        x: `${n.position.x}px`,
        y: `${n.position.y}px`,
        width: n.width ? `${n.width}px` : '',
        selected: !!n.selected,
        index: i,
        handles: [
          ...(s.target ? [{ id: `${n.id}:target`, kind: 'target', side: s.target, node: n.id, active: connection?.to?.node === n.id && connection.kind === 'source', valid: !!connection && connection.kind === 'source' && connection.from !== n.id }] : []),
          ...(s.source ? [{ id: `${n.id}:source`, kind: 'source', side: s.source, node: n.id, active: connection?.to?.node === n.id && connection.kind === 'target', valid: !!connection && connection.kind === 'target' && connection.from !== n.id }] : []),
        ],
        aria: `${n.label}${n.description ? `, ${n.description}` : ''}${n.selected ? ', selected' : ''}`,
      }
    })
    const edgeList = edges.flatMap((e) => {
      const s = byId(e.source)
      const t = byId(e.target)
      if (!s || !t) return []
      const ss = sides(s).source ?? 'bottom'
      const ts = sides(t).target ?? 'top'
      const { path, mid } = edgePath(e.type ?? 'bezier', handleAt(s, ss), ss, handleAt(t, ts), ts)
      return [{
        id: e.id,
        d: path,
        label: e.label ?? '',
        lx: `${mid.x}px`,
        ly: `${mid.y}px`,
        animated: !!e.animated,
        selected: !!e.selected,
        fresh: fresh.has(e.id),
        color: e.color ?? '',
        marker: e.markerEnd ? `url(#${uid}-${e.markerEnd})` : '',
        aria: `Edge from ${s.label} to ${t.label}${e.label ? `, ${e.label}` : ''}`,
      }]
    })
    let line = ''
    if (connection) {
      const n = byId(connection.from)!
      const from = handleAt(n, connection.side)
      const end = connection.to?.at ?? connection.at
      const endSide: FlowSide = connection.to?.side ?? (({ top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const)[connection.side])
      line = connection.kind === 'source'
        ? edgePath(opts.connectionType, from, connection.side, end, endSide).path
        : edgePath(opts.connectionType, end, endSide, from, connection.side).path
    }
    // The minimap: every node, and the part of the canvas in view, in one box.
    const view = { x: -vp.x / z, y: -vp.y / z, w: pane.w / z, h: pane.h / z }
    const b = bounds()
    const all = nodes.length ? { x: Math.min(b.x, view.x), y: Math.min(b.y, view.y), w: 0, h: 0 } : { ...view }
    all.w = Math.max(b.x + b.w, view.x + view.w) - all.x
    all.h = Math.max(b.y + b.h, view.y + view.h) - all.y
    // Keep the minimap's aspect (200 × 150) so it never stretches.
    const scale = Math.max(all.w / 200, all.h / 150) || 1
    const vw = 200 * scale
    const vh = 150 * scale
    const vb = { x: all.x - (vw - all.w) / 2 - 10 * scale, y: all.y - (vh - all.h) / 2 - 10 * scale, w: vw + 20 * scale, h: vh + 20 * scale }
    const gap = (opts.gap ?? 20) * z
    return {
      uid,
      nodes: nodeList,
      edges: edgeList,
      labels: edgeList.filter((e) => e.label),
      connection: line,
      connecting: !!connection,
      connectionValid: !!connection?.to,
      dragging,
      locked,
      viewport: { x: `${vp.x}px`, y: `${vp.y}px`, zoom: String(z) },
      zoomText: `${Math.round(z * 100)}%`,
      canZoomIn: z < (opts.maxZoom ?? 2) - 1e-3,
      canZoomOut: z > (opts.minZoom ?? 0.25) + 1e-3,
      background: opts.background ?? 'dots',
      bg: { size: `${gap}px`, x: `${vp.x}px`, y: `${vp.y}px`, dot: `${Math.max(0.6, Math.min(1.4, z))}px` },
      box: box ? { x: `${Math.min(box.x0, box.x1)}px`, y: `${Math.min(box.y0, box.y1)}px`, w: `${Math.abs(box.x1 - box.x0)}px`, h: `${Math.abs(box.y1 - box.y0)}px` } : null,
      minimap: !!opts.minimap,
      controls: !!opts.controls,
      mini: {
        viewBox: `${vb.x} ${vb.y} ${vb.w} ${vb.h}`,
        nodes: nodes.map((n) => ({ id: n.id, x: n.position.x, y: n.position.y, w: size(n).w, h: size(n).h, color: n.color ?? '', selected: !!n.selected })),
        mask: `M${vb.x - vb.w},${vb.y - vb.h} h${vb.w * 3} v${vb.h * 3} h${-vb.w * 3} Z M${view.x},${view.y} v${view.h} h${view.w} v${-view.h} Z`,
        view: { x: view.x, y: view.y, w: view.w, h: view.h },
        stroke: `${1.5 * scale}`,
      },
      selectedCount: sel,
      summary: `Flow with ${nodes.length} nodes and ${edges.length} edges. ${edges.map((e) => `${byId(e.source)?.label ?? e.source} to ${byId(e.target)?.label ?? e.target}`).join(', ')}.`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())

  const emitNodes = () => opts.onNodesChange?.({ nodes: nodes.map((n) => ({ ...n, position: { ...n.position } })) })
  const emitEdges = () => opts.onEdgesChange?.({ edges: edges.map((e) => ({ ...e })) })
  let lastSel = ''
  const emitSelection = () => {
    const sel = { nodes: nodes.filter((n) => n.selected).map((n) => n.id), edges: edges.filter((e) => e.selected).map((e) => e.id) }
    const key = JSON.stringify(sel)
    if (key === lastSel) return
    lastSel = key
    opts.onSelectionChange?.(sel)
  }

  // ---- viewport
  let glide: { pause(): unknown } | undefined
  const setViewport = (next: FlowViewport, animated = false) => {
    glide?.pause()
    const target = { ...next, zoom: clampZoom(next.zoom) }
    if (!animated || reducedMotion()) {
      vp = target
      refresh()
      return
    }
    const from = { ...vp }
    const t = { p: 0 }
    glide = animate(t, {
      p: 1,
      duration: 650,
      ease: 'outExpo',
      onUpdate: () => {
        vp = { x: from.x + (target.x - from.x) * t.p, y: from.y + (target.y - from.y) * t.p, zoom: from.zoom + (target.zoom - from.zoom) * t.p }
        refresh()
      },
    })
  }
  const zoomAt = (factor: number, at: Pt = { x: pane.w / 2, y: pane.h / 2 }, animated = false) => {
    const zoom = clampZoom(vp.zoom * factor)
    const k = zoom / vp.zoom
    setViewport({ x: at.x - (at.x - vp.x) * k, y: at.y - (at.y - vp.y) * k, zoom }, animated)
  }
  const fit = (animated = true, padding = 0.12) => {
    if (!nodes.length) return
    const b = bounds()
    const zoom = clampZoom(Math.min(pane.w / (b.w * (1 + padding * 2) || 1), pane.h / (b.h * (1 + padding * 2) || 1)))
    setViewport({ x: pane.w / 2 - (b.x + b.w / 2) * zoom, y: pane.h / 2 - (b.y + b.h / 2) * zoom, zoom }, animated)
  }
  const toFlow = (cx: number, cy: number): Pt => {
    const r = root?.getBoundingClientRect()
    return { x: (cx - (r?.left ?? 0) - vp.x) / vp.zoom, y: (cy - (r?.top ?? 0) - vp.y) / vp.zoom }
  }
  const toPane = (cx: number, cy: number): Pt => {
    const r = root?.getBoundingClientRect()
    return { x: cx - (r?.left ?? 0), y: cy - (r?.top ?? 0) }
  }

  // ---- selection
  const selectOnly = (nodeIds: string[], edgeIds: string[] = []) => {
    nodes = nodes.map((n) => (!!n.selected === nodeIds.includes(n.id) ? n : { ...n, selected: nodeIds.includes(n.id) }))
    edges = edges.map((e) => (!!e.selected === edgeIds.includes(e.id) ? e : { ...e, selected: edgeIds.includes(e.id) }))
  }
  const removeSelected = () => {
    const gone = new Set(nodes.filter((n) => n.selected).map((n) => n.id))
    const before = edges.length
    const nodesBefore = nodes.length
    nodes = nodes.filter((n) => !n.selected)
    edges = edges.filter((e) => !e.selected && !gone.has(e.source) && !gone.has(e.target))
    if (nodes.length !== nodesBefore) emitNodes()
    if (edges.length !== before) emitEdges()
    refresh()
    emitSelection()
  }
  const snap = (v: number) => (opts.snapToGrid ? Math.round(v / (opts.gap ?? 20)) * (opts.gap ?? 20) : v)

  const addEdge = (source: string, target: string) => {
    if (source === target || edges.some((e) => e.source === source && e.target === target)) return
    const edge: FlowEdge = { id: `e-${source}-${target}`, source, target, type: opts.connectionType }
    edges = [...edges, edge]
    fresh.add(edge.id)
    setTimeout(() => {
      fresh.delete(edge.id)
      refresh()
    }, 700)
    refresh()
    opts.onConnect?.({ source, target, edge: { ...edge } })
    emitEdges()
  }

  // ---- measuring
  let ro: ResizeObserver | undefined
  const measure = () => {
    if (!root) return
    let changed = false
    for (const el of root.querySelectorAll<HTMLElement>('[data-slot="flow-canvas-node"]')) {
      const id = el.dataset.id!
      const w = el.offsetWidth
      const h = el.offsetHeight
      const old = sizes.get(id)
      if (w && h && (!old || old.w !== w || old.h !== h)) {
        sizes.set(id, { w, h })
        changed = true
      }
    }
    return changed
  }

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      if (!el) return
      root = el
      const paneEl = el
      const readPane = () => {
        pane = { w: paneEl.clientWidth || 800, h: paneEl.clientHeight || 500 }
      }
      readPane()
      // Nodes size to their content: measure them, and again when anything changes.
      // Refit while the view is untouched: when nodes take their real size, and when the canvas
      // itself is resized (a docs page lays out after mount, a window is resized).
      ro = new ResizeObserver(() => {
        const was = `${pane.w}x${pane.h}`
        readPane()
        const changed = measure() || was !== `${pane.w}x${pane.h}`
        if (changed && opts.fitView && !touched) fit(false)
        else refresh()
      })
      ro.observe(paneEl)
      const watchNodes = () => {
        for (const n of paneEl.querySelectorAll('[data-slot="flow-canvas-node"]')) ro?.observe(n)
      }
      const mo = new MutationObserver(() => {
        watchNodes()
        if (measure()) refresh()
      })
      mo.observe(paneEl, { childList: true, subtree: true })
      watchNodes()
      requestAnimationFrame(() => {
        measure()
        readPane()
        if (opts.fitView) fit(false)
        else refresh()
      })
      stops.push(() => {
        ro?.disconnect()
        mo.disconnect()
      })

      const down = (e: PointerEvent) => {
        if (e.button !== 0 && e.button !== 1) return
        const t = e.target as HTMLElement
        if (t.closest('[data-slot="flow-canvas-controls"], [data-slot="flow-canvas-minimap"]')) return
        const handle = t.closest<HTMLElement>('[data-slot="flow-canvas-handle"]')
        const nodeEl = t.closest<HTMLElement>('[data-slot="flow-canvas-node"]')
        const edgeEl = t.closest<SVGElement>('[data-slot="flow-canvas-edge"]')
        paneEl.focus({ preventScroll: true })
        if (handle && !locked) {
          e.preventDefault()
          e.stopPropagation()
          const kind = handle.dataset.kind as 'source' | 'target'
          connection = { from: handle.dataset.node!, kind, side: handle.dataset.side as FlowSide, at: toFlow(e.clientX, e.clientY) }
          refresh()
          const R = 28
          stops.push(bindDrag(paneEl, e, {
            onMove: (m: { x: number; y: number }) => {
              if (!connection) return
              const at = toFlow(m.x, m.y)
              // Snap to the nearest handle of the other kind within reach.
              let best: { node: string; side: FlowSide; at: Pt } | undefined
              let bestD = R / vp.zoom
              for (const n of nodes) {
                if (n.id === connection.from) continue
                const sd = sides(n)[connection.kind === 'source' ? 'target' : 'source']
                if (!sd) continue
                const p = handleAt(n, sd)
                const d = Math.hypot(p.x - at.x, p.y - at.y)
                // Over the node itself counts too.
                const { w, h } = size(n)
                const inside = at.x >= n.position.x && at.x <= n.position.x + w && at.y >= n.position.y && at.y <= n.position.y + h
                if (d < bestD || (inside && !best)) {
                  best = { node: n.id, side: sd, at: p }
                  bestD = inside ? 0 : d
                }
              }
              connection = { ...connection, at, to: best }
              refresh()
            },
            onEnd: () => {
              const c = connection
              connection = null
              if (c?.to) {
                if (c.kind === 'source') addEdge(c.from, c.to.node)
                else addEdge(c.to.node, c.from)
              } else refresh()
            },
          }))
          return
        }
        if (nodeEl && e.button === 0) {
          const id = nodeEl.dataset.id!
          const n = byId(id)
          if (!n) return
          if (e.shiftKey || e.metaKey || e.ctrlKey) {
            nodes = nodes.map((x) => (x.id === id ? { ...x, selected: !x.selected } : x))
          } else if (!n.selected) selectOnly([id])
          refresh()
          emitSelection()
          if (locked || n.draggable === false) return
          const moving = nodes.filter((x) => x.selected && x.draggable !== false)
          if (!moving.length) return
          const start = toFlow(e.clientX, e.clientY)
          const origin = new Map(moving.map((x) => [x.id, { ...x.position }]))
          let moved = false
          stops.push(bindDrag(paneEl, e, {
            threshold: 3,
            onMove: (m: { x: number; y: number }) => {
              const p = toFlow(m.x, m.y)
              if (!moved) {
                moved = true
                dragging = 'node'
              }
              nodes = nodes.map((x) => {
                const o = origin.get(x.id)
                return o ? { ...x, position: { x: snap(o.x + p.x - start.x), y: snap(o.y + p.y - start.y) } } : x
              })
              refresh()
            },
            onEnd: () => {
              dragging = ''
              refresh()
              if (moved) emitNodes()
            },
          }))
          return
        }
        if (edgeEl && e.button === 0) {
          const id = edgeEl.dataset.id!
          if (e.shiftKey || e.metaKey || e.ctrlKey) edges = edges.map((x) => (x.id === id ? { ...x, selected: !x.selected } : x))
          else selectOnly([], [id])
          refresh()
          emitSelection()
          return
        }
        // The pane: Shift draws a selection box, otherwise drag to pan.
        e.preventDefault()
        glide?.pause()
        if (e.shiftKey && e.button === 0) {
          const p0 = toPane(e.clientX, e.clientY)
          box = { x0: p0.x, y0: p0.y, x1: p0.x, y1: p0.y }
          const keep = new Set(nodes.filter((n) => n.selected).map((n) => n.id))
          refresh()
          stops.push(bindDrag(paneEl, e, {
            onMove: (m: { x: number; y: number }) => {
              const p = toPane(m.x, m.y)
              box = { ...box!, x1: p.x, y1: p.y }
              const a = { x: (Math.min(box.x0, box.x1) - vp.x) / vp.zoom, y: (Math.min(box.y0, box.y1) - vp.y) / vp.zoom }
              const b = { x: (Math.max(box.x0, box.x1) - vp.x) / vp.zoom, y: (Math.max(box.y0, box.y1) - vp.y) / vp.zoom }
              const hit = nodes.filter((n) => {
                const { w, h } = size(n)
                return n.position.x < b.x && n.position.x + w > a.x && n.position.y < b.y && n.position.y + h > a.y
              }).map((n) => n.id)
              selectOnly([...new Set([...keep, ...hit])])
              refresh()
            },
            onEnd: () => {
              box = null
              refresh()
              emitSelection()
            },
          }))
          return
        }
        if (locked) {
          selectOnly([])
          refresh()
          emitSelection()
          return
        }
        const v0 = { ...vp }
        let moved = false
        stops.push(bindDrag(paneEl, e, {
          threshold: 2,
          onMove: (m: { x: number; y: number }) => {
            moved = true
            touched = true
            dragging = 'pane'
            setViewport({ x: v0.x + m.x - e.clientX, y: v0.y + m.y - e.clientY, zoom: v0.zoom })
          },
          onEnd: () => {
            dragging = ''
            if (!moved) selectOnly([])
            refresh()
            emitSelection()
          },
        }))
      }
      const wheel = (e: WheelEvent) => {
        if ((e.target as HTMLElement).closest('[data-slot="flow-canvas-minimap"], [data-slot="flow-canvas-controls"]')) return
        if (locked) return
        e.preventDefault()
        glide?.pause()
        touched = true
        if (opts.panOnScroll && !e.ctrlKey) {
          setViewport({ x: vp.x - (e.shiftKey ? e.deltaY : e.deltaX), y: vp.y - (e.shiftKey ? 0 : e.deltaY), zoom: vp.zoom })
          return
        }
        const speed = e.deltaMode === 1 ? 0.05 : e.ctrlKey ? 0.01 : 0.002
        zoomAt(Math.exp(-e.deltaY * speed), toPane(e.clientX, e.clientY))
      }
      const dbl = (e: MouseEvent) => {
        const t = e.target as HTMLElement
        if (locked || t.closest('[data-slot="flow-canvas-node"], [data-slot="flow-canvas-controls"], [data-slot="flow-canvas-minimap"], [data-slot="flow-canvas-edge"]')) return
        touched = true
        zoomAt(e.shiftKey ? 0.5 : 2, toPane(e.clientX, e.clientY), true)
      }
      const key = (e: KeyboardEvent) => {
        const t = e.target as HTMLElement
        if (t.matches('input, textarea, [contenteditable]')) return
        const sel = nodes.filter((n) => n.selected)
        const arrows: Record<string, Pt> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } }
        if ((e.key === 'Backspace' || e.key === 'Delete') && !locked) removeSelected()
        else if (e.key === 'Escape') {
          selectOnly([])
          refresh()
          emitSelection()
        } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a') {
          selectOnly(nodes.map((n) => n.id), edges.map((x) => x.id))
          refresh()
          emitSelection()
        } else if (arrows[e.key] && sel.length && !locked) {
          const step = e.shiftKey ? (opts.gap ?? 20) : opts.snapToGrid ? (opts.gap ?? 20) : 5
          const d = arrows[e.key]
          nodes = nodes.map((n) => (n.selected ? { ...n, position: { x: snap(n.position.x + d.x * step), y: snap(n.position.y + d.y * step) } } : n))
          refresh()
          emitNodes()
        } else if ((e.key === 'Enter' || e.key === ' ') && t.dataset.slot === 'flow-canvas-node') {
          selectOnly([t.dataset.id!])
          refresh()
          emitSelection()
        } else if (e.key === '+' || e.key === '=') zoomAt(1.2, undefined, true)
        else if (e.key === '-') zoomAt(1 / 1.2, undefined, true)
        else return
        e.preventDefault()
      }
      // The minimap: press or drag to centre the view there; the wheel zooms.
      const mini = (e: PointerEvent) => {
        const svg = (e.target as Element).closest<SVGSVGElement>('[data-slot="flow-canvas-minimap"] svg')
        if (!svg || e.button !== 0) return
        e.preventDefault()
        e.stopPropagation()
        glide?.pause()
        touched = true
        const go = (cx: number, cy: number, animated: boolean) => {
          const m = svg.getScreenCTM()
          if (!m) return
          const p = new DOMPoint(cx, cy).matrixTransform(m.inverse())
          setViewport({ x: pane.w / 2 - p.x * vp.zoom, y: pane.h / 2 - p.y * vp.zoom, zoom: vp.zoom }, animated)
        }
        go(e.clientX, e.clientY, true)
        stops.push(bindDrag(svg as unknown as HTMLElement, e, { onMove: (m: { x: number; y: number }) => go(m.x, m.y, false), onEnd: () => {} }))
      }
      const miniWheel = (e: WheelEvent) => {
        if (!(e.target as Element).closest('[data-slot="flow-canvas-minimap"]')) return
        e.preventDefault()
        touched = true
        zoomAt(Math.exp(-e.deltaY * 0.004))
      }
      const focusNode = (e: FocusEvent) => {
        const t = e.target as HTMLElement
        if (t.dataset?.slot !== 'flow-canvas-node') return
        // Keep a focused node in view.
        const n = byId(t.dataset.id!)
        if (!n) return
        const { w, h } = size(n)
        const sx = n.position.x * vp.zoom + vp.x
        const sy = n.position.y * vp.zoom + vp.y
        if (sx < 0 || sy < 0 || sx + w * vp.zoom > pane.w || sy + h * vp.zoom > pane.h) {
          setViewport({ x: pane.w / 2 - (n.position.x + w / 2) * vp.zoom, y: pane.h / 2 - (n.position.y + h / 2) * vp.zoom, zoom: vp.zoom }, true)
        }
      }
      paneEl.addEventListener('pointerdown', mini, true)
      paneEl.addEventListener('pointerdown', down)
      paneEl.addEventListener('wheel', miniWheel, { passive: false, capture: true })
      paneEl.addEventListener('wheel', wheel, { passive: false })
      paneEl.addEventListener('dblclick', dbl)
      paneEl.addEventListener('keydown', key)
      paneEl.addEventListener('focusin', focusNode)
      stops.push(() => {
        paneEl.removeEventListener('pointerdown', mini, true)
        paneEl.removeEventListener('pointerdown', down)
        paneEl.removeEventListener('wheel', miniWheel, { capture: true } as EventListenerOptions)
        paneEl.removeEventListener('wheel', wheel)
        paneEl.removeEventListener('dblclick', dbl)
        paneEl.removeEventListener('keydown', key)
        paneEl.removeEventListener('focusin', focusNode)
      })
    },
    zoomIn() {
      touched = true
      zoomAt(1.2, undefined, true)
    },
    zoomOut() {
      touched = true
      zoomAt(1 / 1.2, undefined, true)
    },
    fitView() {
      fit(true)
    },
    toggleLock() {
      locked = !locked
      if (locked) connection = null
      refresh()
    },
    /** Removes the selected nodes (with their edges) and edges. */
    deleteSelected() {
      removeSelected()
    },
    setViewport(v: FlowViewport) {
      touched = true
      setViewport(v, true)
    },
    getViewport: () => ({ ...vp }),
    setNodes(v: FlowNode[]) {
      const known = new Set(nodes.map((n) => n.id))
      nodes = (v ?? []).map((n) => ({ ...n, selected: n.selected ?? byId(n.id)?.selected }))
      for (const id of [...sizes.keys()]) if (!nodes.some((n) => n.id === id)) sizes.delete(id)
      const added = nodes.some((n) => !known.has(n.id))
      refresh()
      if (added && opts.fitView && !touched && root) requestAnimationFrame(() => {
        measure()
        fit(true)
      })
    },
    setEdges(v: FlowEdge[]) {
      const known = new Set(edges.map((e) => e.id))
      edges = (v ?? []).map((e) => ({ ...e, selected: e.selected ?? edges.find((x) => x.id === e.id)?.selected }))
      for (const e of edges) if (!known.has(e.id) && known.size) {
        fresh.add(e.id)
        setTimeout(() => {
          fresh.delete(e.id)
          refresh()
        }, 700)
      }
      refresh()
    },
    setBackground(v: Options['background']) {
      opts = { ...opts, background: v ?? 'dots' }
      refresh()
    },
    setGap(v: number | undefined) {
      opts = { ...opts, gap: v ?? 20 }
      refresh()
    },
    setSnapToGrid(v: boolean | undefined) {
      opts = { ...opts, snapToGrid: !!v }
    },
    setMinimap(v: boolean | undefined) {
      opts = { ...opts, minimap: !!v }
      refresh()
    },
    setControls(v: boolean | undefined) {
      opts = { ...opts, controls: !!v }
      refresh()
    },
    setFitView(v: boolean | undefined) {
      opts = { ...opts, fitView: !!v }
    },
    setMinZoom(v: number | undefined) {
      opts = { ...opts, minZoom: v ?? 0.25 }
    },
    setMaxZoom(v: number | undefined) {
      opts = { ...opts, maxZoom: v ?? 2 }
    },
    setPanOnScroll(v: boolean | undefined) {
      opts = { ...opts, panOnScroll: !!v }
    },
    setConnectionType(v: FlowEdge['type'] | undefined) {
      opts = { ...opts, connectionType: v ?? 'bezier' }
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    destroy() {
      glide?.pause()
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
