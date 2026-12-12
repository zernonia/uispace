// Layout and viewport: an element's size, whether it's on screen, scroll position, media queries.
import { createSource, resolve, type Source, type Target } from './source'

// ------------------------------------------------------------------ element size

export interface ElementSize { width: number; height: number }

/** An element's size, kept current with a ResizeObserver. `box: 'border-box'` includes padding and border. */
export function createElementSize(target: Target, options: { box?: 'content-box' | 'border-box'; initial?: ElementSize } = {}): Source<ElementSize> {
  return createSource<ElementSize>(options.initial ?? { width: 0, height: 0 }, ({ set }) => {
    const el = resolve(target)
    if (!el) return
    const border = options.box === 'border-box'
    const ro = new ResizeObserver(([entry]) => {
      const box = border ? entry.borderBoxSize?.[0] : entry.contentBoxSize?.[0]
      set(box ? { width: box.inlineSize, height: box.blockSize } : { width: entry.contentRect.width, height: entry.contentRect.height })
    })
    ro.observe(el, { box: options.box ?? 'content-box' })
    return () => ro.disconnect()
  })
}

// ------------------------------------------------------------------ intersection

export interface IntersectionState {
  /** Whether any part of the element is in view (past the threshold). */
  visible: boolean
  /** How much of it shows, 0 to 1. */
  ratio: number
}

export interface IntersectionOptions {
  root?: Target
  rootMargin?: string
  threshold?: number | number[]
  /** Stop watching once it has been seen, for reveal-on-scroll. */
  once?: boolean
}

/** Whether an element is on screen, with an IntersectionObserver. */
export function createIntersection(target: Target, options: IntersectionOptions = {}): Source<IntersectionState> {
  return createSource<IntersectionState>({ visible: false, ratio: 0 }, ({ get, set }) => {
    const el = resolve(target)
    if (!el) return
    if (options.once && get().visible) return
    const io = new IntersectionObserver(([e]) => {
      set({ visible: e.isIntersecting, ratio: e.intersectionRatio })
      if (options.once && e.isIntersecting) io.disconnect()
    }, { root: resolve(options.root) ?? null, rootMargin: options.rootMargin, threshold: options.threshold ?? 0 })
    io.observe(el)
    return () => io.disconnect()
  })
}

// ------------------------------------------------------------------ scroll

export interface ScrollState {
  x: number
  y: number
  /** Which way it last moved on each axis, or null before it has. */
  directionX: 'left' | 'right' | null
  directionY: 'up' | 'down' | null
  /** Whether each edge has been reached (within `offset`). */
  arrived: { top: boolean; bottom: boolean; left: boolean; right: boolean }
  /** True while scrolling, until it has been still for `idle` ms. */
  scrolling: boolean
  /** How far down it is, 0 to 1. */
  progress: number
}

const SCROLL: ScrollState = { x: 0, y: 0, directionX: null, directionY: null, arrived: { top: true, bottom: false, left: true, right: false }, scrolling: false, progress: 0 }

/** Scroll position, direction and edges, of the window or a scrolling element. */
export function createScroll(target?: Target | Window, options: { offset?: number; idle?: number } = {}): Source<ScrollState> {
  const { offset = 0, idle = 150 } = options
  return createSource<ScrollState>(SCROLL, ({ get, set }) => {
    const t = target instanceof Window ? target : resolve(target as Target) ?? window
    const el = t instanceof Window ? document.scrollingElement ?? document.documentElement : t
    let timer: ReturnType<typeof setTimeout>
    const read = (scrolling: boolean) => {
      const x = el.scrollLeft, y = el.scrollTop
      const maxX = el.scrollWidth - el.clientWidth, maxY = el.scrollHeight - el.clientHeight
      const prev = get()
      set({
        x, y,
        directionX: x > prev.x ? 'right' : x < prev.x ? 'left' : prev.directionX,
        directionY: y > prev.y ? 'down' : y < prev.y ? 'up' : prev.directionY,
        arrived: { top: y <= offset, bottom: y >= maxY - offset - 1, left: x <= offset, right: x >= maxX - offset - 1 },
        scrolling,
        progress: maxY > 0 ? Math.min(1, Math.max(0, y / maxY)) : 0,
      })
    }
    const on = () => {
      read(true)
      clearTimeout(timer)
      timer = setTimeout(() => read(false), idle)
    }
    t.addEventListener('scroll', on, { passive: true })
    read(false)
    return () => { clearTimeout(timer); t.removeEventListener('scroll', on) }
  })
}

// ------------------------------------------------------------------ media queries

/** Whether a media query matches: `'(min-width: 768px)'`, `'(hover: hover)'`. Starts at `initial` (false) on the server. */
export function createMediaQuery(query: string, options: { initial?: boolean } = {}): Source<boolean> {
  return createSource(options.initial ?? false, ({ set }) => {
    const mq = matchMedia(query)
    const on = () => set(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  })
}

/** Tailwind's breakpoints, in px. */
export const BREAKPOINTS = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 } as const

export interface BreakpointsState<K extends string> {
  /** The widest breakpoint the viewport has reached, or null below the smallest. */
  current: K | null
  /** For each breakpoint, whether the viewport is at least that wide. */
  up: Record<K, boolean>
}

/** Which breakpoints the viewport has reached. Pass your own (`{ phone: 0, tablet: 768 }`) or use Tailwind's. */
export function createBreakpoints<K extends string = keyof typeof BREAKPOINTS>(points: Record<K, number> = BREAKPOINTS as any): Source<BreakpointsState<K>> {
  const keys = (Object.keys(points) as K[]).sort((a, b) => points[a] - points[b])
  const state = (w: number): BreakpointsState<K> => {
    const up = Object.fromEntries(keys.map((k) => [k, w >= points[k]])) as Record<K, boolean>
    return { current: [...keys].reverse().find((k) => up[k]) ?? null, up }
  }
  return createSource(state(0), ({ get, set }) => {
    const lists = keys.map((k) => matchMedia(`(min-width: ${points[k]}px)`))
    const on = () => {
      const next = state(Math.max(0, ...keys.filter((_, i) => lists[i].matches).map((k) => points[k])))
      // Keep the same `up` object when nothing moved, so the snapshot holds still.
      if (next.current !== get().current) set(next)
    }
    set(state(Math.max(0, ...keys.filter((_, i) => lists[i].matches).map((k) => points[k]))))
    lists.forEach((l) => l.addEventListener('change', on))
    return () => lists.forEach((l) => l.removeEventListener('change', on))
  })
}
