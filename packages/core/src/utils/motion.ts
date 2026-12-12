// Motion: a spring-driven number, reduced motion, a draggable value that glides, and parallax.
import { bindDrag } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance, rubberBand } from '@ui-sdk/core/gesture'
import { spring, type SpringOptions, type SpringRun } from '../physics'
import { createSource, resolve, type Source, type Target } from './source'
import { createMediaQuery } from './layout'

/** Whether the user asked for less motion (`prefers-reduced-motion: reduce`). */
export function createReducedMotion(): Source<boolean> {
  return createMediaQuery('(prefers-reduced-motion: reduce)')
}

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// ------------------------------------------------------------------ spring

export interface SpringState {
  /** The value now, on its way to `target`. */
  value: number
  /** Where it's heading. */
  target: number
  /** Whether it's still moving. */
  moving: boolean
}

export interface SpringSource extends Source<SpringState> {
  /** Springs to a new target, carrying the current velocity (units per ms) if given. */
  set(target: number, velocity?: number): Promise<void>
  /** Jumps straight to a value, with no animation. */
  jump(value: number): void
}

/**
 * A number that springs to each new target, with the same `response` and `damping` the
 * components use. Under reduced motion it jumps.
 */
export function createSpring(initial = 0, options: SpringOptions = {}): SpringSource {
  const src = createSource<SpringState>({ value: initial, target: initial, moving: false }, () => () => run?.stop())
  let run: SpringRun | undefined
  let last = { t: 0, v: initial }
  let velocity = 0
  return {
    initialState: src.initialState,
    get: src.get,
    subscribe: src.subscribe,
    set(target, v) {
      run?.stop()
      const from = src.get().value
      if (reduced()) { src.set({ value: target, target, moving: false }); return Promise.resolve() }
      src.set({ ...src.get(), target, moving: true })
      run = spring(from, target, v ?? velocity, (value) => {
        const now = performance.now()
        if (now > last.t) velocity = (value - last.v) / (now - last.t)
        last = { t: now, v: value }
        src.set({ value, target, moving: true })
      }, options)
      const mine = run
      return run.done.then(() => { if (run === mine) { velocity = 0; src.set({ value: target, target, moving: false }) } })
    },
    jump(value) {
      run?.stop()
      velocity = 0
      src.set({ value, target: value, moving: false })
    },
  }
}

// ------------------------------------------------------------------ inertia

export interface InertiaState {
  x: number
  y: number
  /** Whether a finger or mouse is holding it. */
  dragging: boolean
  /** Whether it's gliding after a throw. */
  gliding: boolean
}

export interface InertiaOptions {
  /** Which way it moves. Defaults to both. */
  axis?: 'x' | 'y' | 'both'
  /** How far it can go; past an edge it stretches and springs back. */
  bounds?: { left?: number; right?: number; top?: number; bottom?: number }
  /** How quickly a throw slows: closer to 1 glides further. Defaults to 0.995, a scroll view's. */
  deceleration?: number
}

export interface InertiaSource extends Source<InertiaState> {
  /** Moves it to a place, springing there. */
  to(x: number, y: number): Promise<void>
}

/**
 * Drag an element and throw it: it glides on with the release velocity, slows down, and springs
 * back inside its bounds. The state holds the offset; put it on `translate` yourself.
 */
export function createInertia(target: Target<HTMLElement>, options: InertiaOptions = {}): InertiaSource {
  const { axis = 'both', bounds = {}, deceleration = 0.995 } = options
  const lo = { x: bounds.left ?? -Infinity, y: bounds.top ?? -Infinity }
  const hi = { x: bounds.right ?? Infinity, y: bounds.bottom ?? Infinity }
  const clamp = (k: 'x' | 'y', v: number) => Math.min(hi[k], Math.max(lo[k], v))
  const stretch = (k: 'x' | 'y', v: number) => {
    if (v < lo[k]) return lo[k] - rubberBand(lo[k] - v, 400)
    if (v > hi[k]) return hi[k] + rubberBand(v - hi[k], 400)
    return v
  }
  let runs: SpringRun[] = []
  const stop = () => { runs.forEach((r) => r.stop()); runs = [] }
  const glide = (src: ReturnType<typeof createSource<InertiaState>>, to: { x: number; y: number }, v: { x: number; y: number }) => {
    stop()
    const from = src.get()
    if (reduced()) { src.set({ ...from, ...to, gliding: false }); return Promise.resolve() }
    src.set({ ...from, gliding: true })
    const pos = { x: from.x, y: from.y }
    runs = (['x', 'y'] as const).map((k) => spring(from[k], to[k], v[k], (val) => { pos[k] = val; src.set({ ...src.get(), x: pos.x, y: pos.y }) }, { response: 0.55, damping: 1 }))
    const mine = runs
    return Promise.all(runs.map((r) => r.done)).then(() => { if (runs === mine) src.set({ ...src.get(), gliding: false }) })
  }
  const src = createSource<InertiaState>({ x: 0, y: 0, dragging: false, gliding: false }, ({ get, set }) => {
    const el = resolve(target)
    if (!el) return
    el.style.touchAction = axis === 'x' ? 'pan-y' : axis === 'y' ? 'pan-x' : 'none'
    let stopDrag: (() => void) | undefined
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      stop()
      const start = { ...get() }
      const tx = createVelocityTracker(), ty = createVelocityTracker()
      stopDrag = bindDrag(el, e, {
        threshold: 3,
        onStart: () => set({ ...get(), dragging: true }),
        onMove: (m) => {
          tx.add(m.event.timeStamp, m.x); ty.add(m.event.timeStamp, m.y)
          const x = axis === 'y' ? start.x : stretch('x', start.x + m.x - e.clientX)
          const y = axis === 'x' ? start.y : stretch('y', start.y + m.y - e.clientY)
          set({ ...get(), x, y })
        },
        onEnd: (end) => {
          set({ ...get(), dragging: false })
          const v = { x: axis === 'y' ? 0 : tx.velocity(end.timeStamp), y: axis === 'x' ? 0 : ty.velocity(end.timeStamp) }
          const now = get()
          glide(src, { x: clamp('x', now.x + projectDistance(v.x, deceleration)), y: clamp('y', now.y + projectDistance(v.y, deceleration)) }, v)
        },
      })
    }
    el.addEventListener('pointerdown', down)
    return () => { stopDrag?.(); stop(); el.removeEventListener('pointerdown', down) }
  })
  return { initialState: src.initialState, get: src.get, subscribe: src.subscribe, to: (x, y) => glide(src, { x: clamp('x', x), y: clamp('y', y) }, { x: 0, y: 0 }) }
}

// ------------------------------------------------------------------ parallax

export interface ParallaxState {
  /** -1 (left) to 1 (right): where the pointer is across the target, eased. */
  x: number
  /** -1 (top) to 1 (bottom). */
  y: number
  /** Whether the pointer is over the target. */
  active: boolean
}

/**
 * Where the pointer sits over an element, from -1 to 1 on each axis, eased on a spring and
 * settling back to 0 when it leaves. Multiply it into `translate` or `rotate` per layer.
 */
export function createParallax(target: Target<HTMLElement>, options: SpringOptions = {}): Source<ParallaxState> {
  return createSource<ParallaxState>({ x: 0, y: 0, active: false }, ({ get, set }) => {
    const el = resolve(target)
    if (!el || reduced()) return
    const springs = { x: createSpring(0, { response: 0.5, damping: 0.9, ...options }), y: createSpring(0, { response: 0.5, damping: 0.9, ...options }) }
    const offs = (['x', 'y'] as const).map((k) => springs[k].subscribe((s) => set({ ...get(), [k]: s.value })))
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      springs.x.set(((e.clientX - r.left) / r.width) * 2 - 1)
      springs.y.set(((e.clientY - r.top) / r.height) * 2 - 1)
      if (!get().active) set({ ...get(), active: true })
    }
    const leave = () => { springs.x.set(0); springs.y.set(0); set({ ...get(), active: false }) }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { offs.forEach((o) => o()); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  })
}
