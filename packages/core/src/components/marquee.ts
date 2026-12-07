// Marquee: an endless row that drifts sideways and eases to a crawl while hovered.
// The items render twice; the track slides by one copy's width and wraps seamlessly.
import { follow } from '../follow'

export interface MarqueeState<T> {
  /** Items twice over, keyed per copy. */
  loop: { key: string; item: T; copy: boolean }[]
}

export interface MarqueeOptions<T> {
  items: T[]
  /** Pixels per second. Default 60; negative runs the other way. */
  speed?: number
}

export interface Marquee<T> {
  getState(): MarqueeState<T>
  subscribe(listener: () => void): () => void
  mount(root: HTMLElement): void
  setItems(items: T[]): void
  setSpeed(speed: number | undefined): void
  destroy(): void
}

export function createMarquee<T>(options: MarqueeOptions<T>): Marquee<T> {
  let items = options.items
  let speed = options.speed ?? 60
  let root: HTMLElement | undefined
  let frame = 0
  let last = 0
  let offset = 0
  const listeners = new Set<() => void>()
  const make = (): MarqueeState<T> => ({
    loop: [...items.map((item, i) => ({ key: `a${i}`, item, copy: false })), ...items.map((item, i) => ({ key: `b${i}`, item, copy: true }))],
  })
  let state = make()
  // Hovering eases the pace down to a crawl instead of stopping dead.
  const pace = follow({ k: 1 }, () => {}, 260)
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - (last || now)) / 1000)
    last = now
    const track = root?.querySelector<HTMLElement>('[data-slot="marquee-track"]')
    if (track) {
      const half = track.scrollWidth / 2
      offset = half ? (((offset + speed * pace.get('k') * dt) % half) + half) % half : 0
      track.style.translate = `${(-offset).toFixed(2)}px 0`
    }
    frame = requestAnimationFrame(tick)
  }
  const onEnter = () => pace.set({ k: 0.12 })
  const onLeave = () => pace.set({ k: 1 })
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    mount(el) {
      root = el
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointerleave', onLeave)
      if (!still.matches) frame = requestAnimationFrame(tick)
    },
    setItems(next) {
      if (next === items) return
      items = next
      state = make()
      listeners.forEach((l) => l())
    },
    setSpeed(next) {
      speed = next ?? 60
    },
    destroy() {
      cancelAnimationFrame(frame)
      pace.stop()
      root?.removeEventListener('pointerenter', onEnter)
      root?.removeEventListener('pointerleave', onLeave)
    },
  }
}
