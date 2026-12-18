// Swipe deck: throw the top card with momentum; the stack behind follows the drag and
// moves up when it leaves; an undone card flies back in from the side it left.
// Framework code only renders [data-card][data-id] children (top card first) and
// removes a card in onSwipe. The deck watches the DOM for everything else.
import { set } from 'animejs'
import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'

type Dir = 1 | -1
export interface DeckController { fling(dir: Dir): void; destroy(): void }

export function bindSwipeDeck(root: HTMLElement, opts: { onSwipe: (id: string, dir: Dir) => void }): DeckController {
  const width = () => root.clientWidth || 300
  const pos = new Map<HTMLElement, number>() // stack position: 0 = top
  // Springs run per channel: 'x' (sideways and tilt), 'y' (drag/throw lift) and 'stack'
  // (depth). Restacking must not stop an undone card still flying back in sideways.
  const runs = new Map<HTMLElement, Map<string, SpringRun>>()
  const xs = new WeakMap<HTMLElement, number>() // current sideways offset
  const flung = new Map<string, Dir>()
  const leaving = new WeakSet<HTMLElement>()
  let progress = 0 // 0..1 how far the top card is towards leaving
  let stopDrag: (() => void) | undefined

  const cards = () => [...root.querySelectorAll<HTMLElement>('[data-card]')].filter((c) => !leaving.has(c))
  const stop = (el: HTMLElement, channel?: string) => {
    const m = runs.get(el)
    if (!m) return
    for (const [c, r] of m) if (!channel || c === channel) (r.stop(), m.delete(c))
  }
  const stopAll = (el: HTMLElement) => stop(el)
  const track = (el: HTMLElement, channel: string, start: () => SpringRun) => {
    stop(el, channel)
    const r = start()
    if (!runs.has(el)) runs.set(el, new Map())
    runs.get(el)!.set(channel, r)
    return r
  }
  const setX = (el: HTMLElement, x: number) => {
    xs.set(el, x)
    set(el, { x, rotate: (x / width()) * 18 })
    el.style.setProperty('--swipe', (x / width()).toFixed(3))
  }

  const paintStack = (el: HTMLElement, p: number) => {
    pos.set(el, p)
    set(el, { y: p * 16, scale: 1 - p * 0.06 })
    el.style.opacity = p > 2.6 ? String(clamp(3.4 - p, 0, 1)) : '1'
    // Faded-out cards deeper in the stack must not catch clicks meant for what sits below.
    el.style.visibility = p >= 3.4 ? 'hidden' : ''
    el.style.zIndex = String(100 - Math.round(p * 10))
  }

  // Lay the stack out for the current progress; animate = spring to it, else jump.
  const layout = (animate: boolean, velocity = 0) => {
    cards().forEach((el, i) => {
      const target = Math.max(0, i - (i === 0 ? 0 : progress))
      const id = el.dataset.id!
      if (!pos.has(el)) {
        // New element: an undone card comes back from the side it was thrown to.
        const dir = flung.get(id)
        paintStack(el, target)
        if (dir) {
          flung.delete(id)
          const from = dir * width() * 1.3
          setX(el, from)
          track(el, 'x', () => spring(from, 0, 0, (x) => setX(el, x), { response: 0.5, damping: 0.78, el }))
        }
        return
      }
      if (!animate) return paintStack(el, target)
      const from = pos.get(el)!
      if (Math.abs(from - target) < 0.001) return
      track(el, 'stack', () => spring(from, target, velocity, (p) => paintStack(el, p), { response: 0.45, damping: 0.72, epsilon: 0.002, el }))
    })
  }

  const observer = new MutationObserver(() => { progress = 0; layout(true) })
  observer.observe(root, { childList: true, subtree: true })

  const leave = (el: HTMLElement, dir: Dir, x: number, y: number, vx: number, vy: number) => {
    leaving.add(el)
    el.style.pointerEvents = 'none'
    const id = el.dataset.id!
    let reported = false
    stop(el, 'stack')
    track(el, 'x', () => spring(x, dir * width() * 1.7, vx, (nx) => {
      setX(el, nx)
      // Hand the card back to the framework once it is off the deck, not when the spring settles.
      if (!reported && Math.abs(nx) > width() * 1.05) { reported = true; flung.set(id, dir); opts.onSwipe(id, dir) }
    }, { response: 0.42, damping: 1, epsilon: 1, el }))
    track(el, 'y', () => spring(y, y + projectDistance(vy, 0.996) * 0.4, vy, (ny) => set(el, { y: ny }), { response: 0.5, damping: 1, epsilon: 1, el }))
    // The card behind keeps moving up from wherever the drag left it.
    progress = 1
    cards().forEach((c, i) => {
      track(c, 'stack', () => spring(pos.get(c) ?? i + 1, i, 0, (p) => paintStack(c, p), { response: 0.45, damping: 0.75, epsilon: 0.002, el: c }))
    })
  }

  const onDown = (e: PointerEvent) => {
    const top = cards()[0]
    if (!top || !(e.target instanceof Element) || !top.contains(e.target) || (e.target as Element).closest('button')) return
    stopAll(top)
    // Grabbing a card mid-flight (it was just undone) continues from where it is.
    const x0 = xs.get(top) ?? 0
    const tx = createVelocityTracker()
    const ty = createVelocityTracker()
    let dx = 0, dy = 0
    stopDrag = bindDrag(top, e, {
      threshold: dragThreshold,
      onStart: () => { top.dataset.dragging = '' },
      onMove: (s) => {
        dx = s.x - e.clientX
        dy = s.y - e.clientY
        tx.add(s.event.timeStamp, s.x)
        ty.add(s.event.timeStamp, s.y)
        setX(top, x0 + dx)
        set(top, { y: dy * 0.5 })
        progress = clamp(Math.abs(x0 + dx) / (width() * 0.6), 0, 1)
        layout(false)
      },
      onEnd: (end, canceled) => {
        delete top.dataset.dragging
        const vx = tx.velocity(end.timeStamp)
        const vy = ty.velocity(end.timeStamp)
        const x = x0 + dx
        const projected = x + projectDistance(vx, 0.998)
        if (!canceled && Math.abs(projected) > width() * 0.55) return leave(top, projected > 0 ? 1 : -1, x, dy * 0.5, vx, vy)
        // Snap back, carrying the release velocity.
        track(top, 'x', () => spring(x, 0, vx, (nx) => setX(top, nx), { response: 0.38, damping: 0.62, el: top }))
        track(top, 'y', () => spring(dy * 0.5, 0, vy, (y) => set(top, { y }), { response: 0.38, damping: 0.7, el: top }))
        progress = 0
        layout(true, 0)
      },
    })
  }
  root.addEventListener('pointerdown', onDown)
  layout(false)

  return {
    fling(dir) {
      const top = cards()[0]
      if (top) leave(top, dir, xs.get(top) ?? 0, 0, dir * 2.2, -0.3)
    },
    destroy() {
      root.removeEventListener('pointerdown', onDown)
      observer.disconnect()
      stopDrag?.()
      for (const el of runs.keys()) stopAll(el)
    },
  }
}
