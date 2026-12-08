// Signature pad: draw with a mouse, pen or finger. Strokes are smoothed and get thinner
// with speed (and follow pen pressure); undo, clear, and export as an image.
import { store } from '../store'

interface Point { x: number; y: number; w: number }

export function createSignaturePad(options: { onChange?: (e: { empty: boolean; dataUrl: string }) => void }) {
  let opts = options
  let canvas: HTMLCanvasElement | null = null
  let strokes: Point[][] = []
  let current: Point[] | null = null
  let last = { x: 0, y: 0, t: 0 }
  const s = store({ empty: true, strokes: 0 })
  const ink = () => (canvas ? getComputedStyle(canvas).color || '#111' : '#111')
  const fit = () => {
    if (!canvas) return
    const dpr = Math.min(devicePixelRatio || 1, 3)
    canvas.width = Math.round(canvas.clientWidth * dpr)
    canvas.height = Math.round(canvas.clientHeight * dpr)
    redraw()
  }
  const drawStroke = (ctx: CanvasRenderingContext2D, pts: Point[]) => {
    const dpr = canvas!.width / canvas!.clientWidth
    ctx.fillStyle = ctx.strokeStyle = ink()
    ctx.lineCap = ctx.lineJoin = 'round'
    if (pts.length === 1) {
      ctx.beginPath()
      ctx.arc(pts[0].x * dpr, pts[0].y * dpr, (pts[0].w * dpr) / 2, 0, Math.PI * 2)
      ctx.fill()
      return
    }
    // Quadratic curves through midpoints, each segment at its own width.
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]
      const b = pts[i]
      const m0 = i > 1 ? { x: (pts[i - 2].x + a.x) / 2, y: (pts[i - 2].y + a.y) / 2 } : a
      const m1 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
      ctx.lineWidth = ((a.w + b.w) / 2) * dpr
      ctx.beginPath()
      ctx.moveTo(m0.x * dpr, m0.y * dpr)
      ctx.quadraticCurveTo(a.x * dpr, a.y * dpr, m1.x * dpr, m1.y * dpr)
      ctx.stroke()
    }
  }
  const redraw = () => {
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const st of strokes) drawStroke(ctx, st)
    if (current) drawStroke(ctx, current)
  }
  const at = (e: PointerEvent) => {
    const r = canvas!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const width = (p: { x: number; y: number }, e: PointerEvent) => {
    const now = performance.now()
    const v = Math.hypot(p.x - last.x, p.y - last.y) / Math.max(1, now - last.t)
    last = { ...p, t: now }
    const base = e.pointerType === 'pen' && e.pressure > 0 ? 1 + e.pressure * 3.2 : 3.4 - Math.min(2, v * 1.6)
    return Math.max(1, base)
  }
  const report = () => {
    s.set({ empty: !strokes.length, strokes: strokes.length })
    opts.onChange?.({ empty: !strokes.length, dataUrl: strokes.length && canvas ? canvas.toDataURL('image/png') : '' })
  }
  const onDown = (e: PointerEvent) => {
    if (!canvas || e.button > 0) return
    canvas.setPointerCapture(e.pointerId)
    const p = at(e)
    last = { ...p, t: performance.now() }
    current = [{ ...p, w: e.pointerType === 'pen' && e.pressure > 0 ? 1 + e.pressure * 3.2 : 2.6 }]
    redraw()
  }
  const onMove = (e: PointerEvent) => {
    if (!current) return
    const p = at(e)
    const prev = current[current.length - 1]
    if (Math.hypot(p.x - prev.x, p.y - prev.y) < 1.2) return
    const w = width(p, e)
    // Ease the width so it doesn't jump.
    current.push({ ...p, w: prev.w + (w - prev.w) * 0.35 })
    redraw()
  }
  const onUp = () => {
    if (!current) return
    strokes.push(current)
    current = null
    redraw()
    report()
  }
  const sizes = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : undefined
  return {
    ...s,
    mount(root?: HTMLElement) {
      canvas = root?.querySelector('canvas') ?? null
      if (!canvas) return
      canvas.addEventListener('pointerdown', onDown)
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerup', onUp)
      canvas.addEventListener('pointercancel', onUp)
      sizes?.observe(canvas)
      fit()
    },
    setOptions(next: { onChange?: (e: { empty: boolean; dataUrl: string }) => void }) {
      opts = { ...opts, ...next }
    },
    undo() {
      strokes.pop()
      redraw()
      report()
    },
    clear() {
      strokes = []
      redraw()
      report()
    },
    toDataURL: () => (canvas ? canvas.toDataURL('image/png') : ''),
    destroy() {
      sizes?.disconnect()
      canvas?.removeEventListener('pointerdown', onDown)
      canvas?.removeEventListener('pointermove', onMove)
      canvas?.removeEventListener('pointerup', onUp)
      canvas?.removeEventListener('pointercancel', onUp)
    },
  }
}
