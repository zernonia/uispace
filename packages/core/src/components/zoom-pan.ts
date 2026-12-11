// Pan and zoom, after react-zoom-pan-pinch: put anything inside (a big image, a map, a floor
// plan) and zoom it with the wheel, a pinch or a double-click, and drag it around. A fling
// keeps gliding and slows to a stop; past the edges it pulls like a rubber band and springs
// back. Zoom buttons, a reset and the scale sit in a small bar. The arrow keys pan, + and −
// zoom, 0 resets.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { animate } from 'animejs'
import { store } from '../store'
import { reducedMotion } from './chart-kit'

type Options = {
  minScale?: number
  maxScale?: number
  /** The scale it opens at (and resets to). Default 1. */
  initialScale?: number
  /** How much a zoom button or double-click zooms. Default 0.5 (×1.5). */
  step?: number
  /** Show the zoom bar. */
  controls?: boolean
  /** Let the content leave the frame (no bounds). */
  free?: boolean
  onTransform?: (e: { x: number; y: number; scale: number }) => void
}

export function createZoomPan(options: Options = {}) {
  let opts = options
  let x = 0
  let y = 0
  let scale = options.initialScale ?? 1
  let frame = { w: 0, h: 0 }
  let content = { w: 0, h: 0 } // at scale 1: fitted inside the frame
  let fit = 1 // the content's own size × fit = its size at scale 1
  let dragging = false
  let glide: { pause(): unknown } | undefined
  let coast = 0
  let stops: (() => void)[] = []
  const min = () => opts.minScale ?? 1
  const max = () => opts.maxScale ?? 8
  const clampScale = (s: number) => Math.max(min(), Math.min(max(), s))

  /** Where x and y may go at a scale: centred when the content is smaller than the frame. */
  const range = (s = scale) => {
    const cw = content.w * s
    const ch = content.h * s
    return {
      x: cw <= frame.w ? [(frame.w - cw) / 2, (frame.w - cw) / 2] : [frame.w - cw, 0],
      y: ch <= frame.h ? [(frame.h - ch) / 2, (frame.h - ch) / 2] : [frame.h - ch, 0],
    } as { x: [number, number]; y: [number, number] }
  }
  const clamp = (v: number, [a, b]: [number, number]) => Math.max(a, Math.min(b, v))
  // Past the edge the content follows at a third of the distance, like a rubber band.
  const rubber = (v: number, [a, b]: [number, number]) => (opts.free ? v : v < a ? a - (a - v) / 3 : v > b ? b + (v - b) / 3 : v)

  const build = () => ({
    x: `${x}px`,
    y: `${y}px`,
    scale: String(scale * fit),
    percent: `${Math.round(scale * 100)}%`,
    canZoomIn: scale < max() - 1e-3,
    canZoomOut: scale > min() + 1e-3,
    dragging,
    zoomed: Math.abs(scale - (opts.initialScale ?? 1)) > 1e-3,
    controls: !!opts.controls,
  })
  const s = store(build())
  let last = ''
  const refresh = () => {
    s.set(build())
    const key = `${Math.round(x)},${Math.round(y)},${scale.toFixed(3)}`
    if (key !== last) {
      last = key
      opts.onTransform?.({ x, y, scale })
    }
  }
  const stopMotion = () => {
    glide?.pause()
    cancelAnimationFrame(coast)
  }
  /** Eases to a transform, clamped to the bounds. */
  const to = (nx: number, ny: number, ns: number, animated = true) => {
    stopMotion()
    const sc = clampScale(ns)
    const r = range(sc)
    const tx = opts.free ? nx : clamp(nx, r.x)
    const ty = opts.free ? ny : clamp(ny, r.y)
    if (!animated || reducedMotion()) {
      x = tx
      y = ty
      scale = sc
      refresh()
      return
    }
    const from = { x, y, scale }
    const t = { p: 0 }
    glide = animate(t, {
      p: 1,
      duration: 520,
      ease: 'outExpo',
      onUpdate: () => {
        x = from.x + (tx - from.x) * t.p
        y = from.y + (ty - from.y) * t.p
        scale = from.scale + (sc - from.scale) * t.p
        refresh()
      },
    })
  }
  const zoomAt = (factor: number, px: number, py: number, animated: boolean) => {
    const ns = clampScale(scale * factor)
    const k = ns / scale
    to(px - (px - x) * k, py - (py - y) * k, ns, animated)
  }
  const settle = () => to(x, y, scale)

  const api = {
    ...s,
    mount(el?: HTMLElement) {
      const root = el
      const view = el?.querySelector<HTMLElement>('[data-slot="zoom-pan-content"]')
      if (!root || !view) return
      // At scale 1 the content fits inside the frame (scaled down if it is bigger).
      const measure = () => {
        frame = { w: root.clientWidth, h: root.clientHeight }
        const nw = view.offsetWidth
        const nh = view.offsetHeight
        fit = nw && nh ? Math.min(1, frame.w / nw, frame.h / nh) : 1
        content = { w: nw * fit, h: nh * fit }
      }
      const init = () => {
        measure()
        const s0 = clampScale(opts.initialScale ?? 1)
        const r = range(s0)
        x = (r.x[0] + r.x[1]) / 2
        y = (r.y[0] + r.y[1]) / 2
        scale = s0
        refresh()
      }
      let ready = false
      const ro = new ResizeObserver(() => {
        const before = { ...frame }
        measure()
        if (!ready && content.w && frame.w) {
          ready = true
          init()
        } else if (before.w !== frame.w || before.h !== frame.h) to(x, y, scale, false)
        else refresh()
      })
      ro.observe(root)
      ro.observe(view)
      // Images inside load later and change the content's size.
      const loaded = (e: Event) => {
        if ((e.target as HTMLElement).tagName === 'IMG') {
          // Only a change in size starts over (a framework may re-set the same src).
          const before = `${content.w}x${content.h}`
          measure()
          if (ready && before === `${content.w}x${content.h}`) return
          ready = false
          if (content.w && frame.w) {
            ready = true
            init()
          }
        }
      }
      view.addEventListener('load', loaded, true)
      stops.push(() => {
        ro.disconnect()
        view.removeEventListener('load', loaded, true)
      })

      const local = (cx: number, cy: number) => {
        const r = root.getBoundingClientRect()
        return { x: cx - r.left, y: cy - r.top }
      }
      // Two pointers pinch; one drags.
      const pointers = new Map<number, { x: number; y: number }>()
      let pinch: { d: number; s: number; cx: number; cy: number; x: number; y: number } | null = null
      const applyPinch = () => {
        if (!pinch || pointers.size < 2) return
        const [a, b] = [...pointers.values()]
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        const ns = clampScale((pinch.s * d) / (pinch.d || 1))
        const k = ns / pinch.s
        scale = ns
        x = (a.x + b.x) / 2 - (pinch.cx - pinch.x) * k
        y = (a.y + b.y) / 2 - (pinch.cy - pinch.y) * k
        refresh()
      }
      // The second finger of a pinch isn't the one being dragged: follow it here.
      const moveAny = (e: PointerEvent) => {
        if (!pinch || !pointers.has(e.pointerId)) return
        pointers.set(e.pointerId, local(e.clientX, e.clientY))
        applyPinch()
      }
      const down = (e: PointerEvent) => {
        if ((e.target as HTMLElement).closest('[data-slot="zoom-pan-controls"]')) return
        if (e.button !== 0) return
        stopMotion()
        root.focus({ preventScroll: true })
        pointers.set(e.pointerId, local(e.clientX, e.clientY))
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()]
          pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: scale, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, x, y }
          return
        }
        e.preventDefault()
        const x0 = x
        const y0 = y
        const tx = createVelocityTracker()
        const ty = createVelocityTracker()
        dragging = true
        refresh()
        stops.push(bindDrag(root, e, {
          onMove: (m) => {
            pointers.set(e.pointerId, local(m.x, m.y))
            if (pinch) return applyPinch()
            tx.add(m.event.timeStamp, m.x)
            ty.add(m.event.timeStamp, m.y)
            const r = range()
            x = rubber(x0 + m.x - e.clientX, r.x)
            y = rubber(y0 + m.y - e.clientY, r.y)
            refresh()
          },
          onEnd: (end) => {
            pointers.delete(e.pointerId)
            dragging = false
            if (pinch) {
              pinch = null
              pointers.clear()
              return settle()
            }
            // A fling keeps going and slows down; it springs back if it ends past an edge.
            let vx = tx.velocity(end.timeStamp) * 16
            let vy = ty.velocity(end.timeStamp) * 16
            if (reducedMotion() || Math.hypot(vx, vy) < 1) return settle()
            const step = () => {
              vx *= 0.93
              vy *= 0.93
              const r = range()
              x += vx
              y += vy
              if (!opts.free && (x < r.x[0] - 60 || x > r.x[1] + 60)) vx *= 0.5
              if (!opts.free && (y < r.y[0] - 60 || y > r.y[1] + 60)) vy *= 0.5
              refresh()
              if (Math.hypot(vx, vy) > 0.4) coast = requestAnimationFrame(step)
              else settle()
            }
            coast = requestAnimationFrame(step)
          },
        }))
      }
      const up = (e: PointerEvent) => pointers.delete(e.pointerId)
      let wheelEnd = 0
      const wheel = (e: WheelEvent) => {
        e.preventDefault()
        stopMotion()
        const p = local(e.clientX, e.clientY)
        const speed = e.deltaMode === 1 ? 0.05 : e.ctrlKey ? 0.012 : 0.0025
        const ns = clampScale(scale * Math.exp(-e.deltaY * speed))
        const k = ns / scale
        scale = ns
        const r = range()
        x = opts.free ? p.x - (p.x - x) * k : clamp(p.x - (p.x - x) * k, r.x)
        y = opts.free ? p.y - (p.y - y) * k : clamp(p.y - (p.y - y) * k, r.y)
        refresh()
        clearTimeout(wheelEnd)
        wheelEnd = window.setTimeout(settle, 120)
      }
      const dbl = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('[data-slot="zoom-pan-controls"]')) return
        const p = local(e.clientX, e.clientY)
        // At the most zoomed, a double-click goes back to the start.
        if (scale >= max() - 1e-3) api.reset()
        else zoomAt(e.shiftKey ? 1 / (1 + (opts.step ?? 0.5)) : 1 + (opts.step ?? 0.5), p.x, p.y, true)
      }
      const key = (e: KeyboardEvent) => {
        if ((e.target as HTMLElement).closest('[data-slot="zoom-pan-controls"]')) return
        const d = e.shiftKey ? 120 : 40
        const moves: Record<string, [number, number]> = { ArrowLeft: [d, 0], ArrowRight: [-d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }
        if (moves[e.key]) to(x + moves[e.key][0], y + moves[e.key][1], scale)
        else if (e.key === '+' || e.key === '=') api.zoomIn()
        else if (e.key === '-') api.zoomOut()
        else if (e.key === '0') api.reset()
        else return
        e.preventDefault()
      }
      root.addEventListener('pointerdown', down)
      root.addEventListener('pointermove', moveAny)
      root.addEventListener('pointerup', up)
      root.addEventListener('pointercancel', up)
      root.addEventListener('wheel', wheel, { passive: false })
      root.addEventListener('dblclick', dbl)
      root.addEventListener('keydown', key)
      stops.push(() => {
        root.removeEventListener('pointerdown', down)
        root.removeEventListener('pointermove', moveAny)
        root.removeEventListener('pointerup', up)
        root.removeEventListener('pointercancel', up)
        root.removeEventListener('wheel', wheel)
        root.removeEventListener('dblclick', dbl)
        root.removeEventListener('keydown', key)
      })
    },
    zoomIn() {
      zoomAt(1 + (opts.step ?? 0.5), frame.w / 2, frame.h / 2, true)
    },
    zoomOut() {
      zoomAt(1 / (1 + (opts.step ?? 0.5)), frame.w / 2, frame.h / 2, true)
    },
    /** Back to the starting scale, centred. */
    reset() {
      const s0 = clampScale(opts.initialScale ?? 1)
      const r = range(s0)
      to((r.x[0] + r.x[1]) / 2, (r.y[0] + r.y[1]) / 2, s0)
    },
    /** Zooms to `scale` around the middle of the frame. */
    zoomTo(v: number) {
      zoomAt(v / scale, frame.w / 2, frame.h / 2, true)
    },
    setMinScale(v: number | undefined) {
      opts = { ...opts, minScale: v }
      settle()
    },
    setMaxScale(v: number | undefined) {
      opts = { ...opts, maxScale: v }
      settle()
    },
    setInitialScale(v: number | undefined) {
      opts = { ...opts, initialScale: v }
    },
    setStep(v: number | undefined) {
      opts = { ...opts, step: v }
    },
    setControls(v: boolean | undefined) {
      opts = { ...opts, controls: !!v }
      refresh()
    },
    setFree(v: boolean | undefined) {
      opts = { ...opts, free: !!v }
      settle()
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    destroy() {
      stopMotion()
      stops.forEach((f) => f())
      stops = []
    },
  }
  return api
}
