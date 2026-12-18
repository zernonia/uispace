// Coverflow: covers in a row, the centre one facing you and the rest turned away in 3D.
// Drag or flick to browse (it lands on the cover the throw carries it to), click a cover
// to bring it to the centre, or use the arrow keys.
import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'

export interface CoverflowItem {
  id: string
  title: string
  color?: string
  /** A cover image; the colour shows until it loads. */
  image?: string
}

export interface CoverflowState<T extends CoverflowItem = CoverflowItem> {
  items: T[]
  index: number
  current: T
}

export interface CoverflowOptions<T extends CoverflowItem = CoverflowItem> {
  items: T[]
  onChange?: (event: { item: T; index: number }) => void
}

export interface Coverflow<T extends CoverflowItem = CoverflowItem> {
  getState(): CoverflowState<T>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setItems(items: T[]): void
  setOptions(options: Pick<CoverflowOptions<T>, 'onChange'>): void
  go(index: number): void
  destroy(): void
}

export function createCoverflow<T extends CoverflowItem>(options: CoverflowOptions<T>): Coverflow<T> {
  let opts = options
  // Starts on the middle cover, so there are covers on both sides.
  const middle = Math.floor(Math.max(0, options.items.length - 1) / 2)
  let state: CoverflowState<T> = { items: options.items, index: middle, current: options.items[middle] }
  let root: HTMLElement | undefined
  let position = middle // fractional index at the centre
  let run: SpringRun | undefined
  let stopDrag: (() => void) | undefined
  let dragged = false
  const listeners = new Set<() => void>()
  const covers = () => [...(root?.querySelectorAll<HTMLElement>('[data-slot="coverflow-item"]') ?? [])]
  const spacing = () => (covers()[0]?.offsetWidth ?? 160) * 0.42

  const paint = () => {
    covers().forEach((el, i) => {
      const o = i - position
      const side = clamp(o, -1, 1)
      const far = Math.abs(o)
      el.style.transform =
        `translateX(${(o * spacing() + side * spacing() * 0.9).toFixed(1)}px) ` +
        `translateZ(${(-Math.min(far, 1) * 140 - far * 20).toFixed(1)}px) rotateY(${(-side * 52).toFixed(2)}deg)`
      el.style.zIndex = String(1000 - Math.round(far * 10))
      el.style.opacity = String(clamp(4.2 - far, 0, 1))
      el.toggleAttribute('data-active', far < 0.5)
    })
  }
  const settle = (target: number, velocity = 0) => {
    const i = clamp(Math.round(target), 0, state.items.length - 1)
    run?.stop()
    run = spring(position, i, velocity, (p) => ((position = p), paint()), { response: 0.42, damping: 0.86, el: root })
    if (i !== state.index) {
      state = { ...state, index: i, current: state.items[i] }
      listeners.forEach((l) => l())
      opts.onChange?.({ item: state.items[i], index: i })
    }
  }
  const onDown = (e: PointerEvent) => {
    run?.stop()
    const start = position
    const tracker = createVelocityTracker()
    dragged = false
    stopDrag = bindDrag(root!, e, {
      threshold: dragThreshold,
      onStart: () => {
        dragged = true
        root!.setAttribute('data-dragging', '')
      },
      onMove: (s) => {
        tracker.add(s.event.timeStamp, s.x)
        const raw = start - (s.x - e.clientX) / spacing()
        const last = state.items.length - 1
        // Past either end it resists, like a rubber band.
        position = raw < 0 ? raw * 0.35 : raw > last ? last + (raw - last) * 0.35 : raw
        paint()
      },
      onEnd: (end) => {
        root!.removeAttribute('data-dragging')
        const v = -tracker.velocity(end.timeStamp) / spacing() // covers per ms
        settle(position + projectDistance(v, 0.994), v)
      },
    })
  }
  const onClick = (e: MouseEvent) => {
    if (dragged) return
    const el = (e.target as Element).closest<HTMLElement>('[data-slot="coverflow-item"]')
    if (el) settle(covers().indexOf(el))
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') settle(state.index + 1), e.preventDefault()
    if (e.key === 'ArrowLeft') settle(state.index - 1), e.preventDefault()
  }
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      el.addEventListener('pointerdown', onDown)
      el.addEventListener('click', onClick)
      el.addEventListener('keydown', onKey)
      paint()
      new MutationObserver(paint).observe(el, { childList: true, subtree: true })
    },
    setItems(items) {
      if (items === state.items) return
      const index = clamp(state.index, 0, items.length - 1)
      state = { items, index, current: items[index] }
      listeners.forEach((l) => l())
    },
    setOptions(next) {
      opts = { ...opts, ...next }
    },
    go: (index) => settle(index),
    destroy() {
      run?.stop()
      stopDrag?.()
      root?.removeEventListener('pointerdown', onDown)
      root?.removeEventListener('click', onClick)
      root?.removeEventListener('keydown', onKey)
    },
  }
}
