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
  const runs = new Map<HTMLElement, SpringRun[]>()
  const flung = new Map<string, Dir>()
  const leaving = new WeakSet<HTMLElement>()
  let progress = 0 // 0..1 how far the top card is towards leaving
  let stopDrag: (() => void) | undefined

  const cards = () => [...root.querySelectorAll<HTMLElement>('[data-card]')].filter((c) => !leaving.has(c))
  const stopAll = (el: HTMLElement) => { runs.get(el)?.forEach((r) => r.stop()); runs.delete(el) }
  const track = (el: HTMLElement, r: SpringRun) => { runs.set(el, [...(runs.get(el) ?? []), r]); return r }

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
          set(el, { x: from, rotate: dir * 24 })
          track(el, spring(from, 0, 0, (x) => set(el, { x, rotate: (x / width()) * 18 }), { response: 0.5, damping: 0.78 }))
        }
        return
      }
      if (!animate) return paintStack(el, target)
      const from = pos.get(el)!
      if (Math.abs(from - target) < 0.001) return
      stopAll(el)
      track(el, spring(from, target, velocity, (p) => paintStack(el, p), { response: 0.45, damping: 0.72, epsilon: 0.002 }))
    })
  }

  const observer = new MutationObserver(() => { progress = 0; layout(true) })
  observer.observe(root, { childList: true, subtree: true })

  const leave = (el: HTMLElement, dir: Dir, x: number, y: number, vx: number, vy: number) => {
    leaving.add(el)
    el.style.pointerEvents = 'none'
    const id = el.dataset.id!
    let reported = false
    track(el, spring(x, dir * width() * 1.7, vx, (nx) => {
      set(el, { x: nx, rotate: (nx / width()) * 18 })
      el.style.setProperty('--swipe', (nx / width()).toFixed(3))
      // Hand the card back to the framework once it is off the deck, not when the spring settles.
      if (!reported && Math.abs(nx) > width() * 1.05) { reported = true; flung.set(id, dir); opts.onSwipe(id, dir) }
    }, { response: 0.42, damping: 1, epsilon: 1 }))
    track(el, spring(y, y + projectDistance(vy, 0.996) * 0.4, vy, (ny) => set(el, { y: ny }), { response: 0.5, damping: 1, epsilon: 1 }))
    // The card behind keeps moving up from wherever the drag left it.
    progress = 1
    cards().forEach((c, i) => {
      stopAll(c)
      track(c, spring(pos.get(c) ?? i + 1, i, 0, (p) => paintStack(c, p), { response: 0.45, damping: 0.75, epsilon: 0.002 }))
    })
  }

  const onDown = (e: PointerEvent) => {
    const top = cards()[0]
    if (!top || !(e.target instanceof Element) || !top.contains(e.target) || (e.target as Element).closest('button')) return
    stopAll(top)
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
        set(top, { x: dx, y: dy * 0.5, rotate: (dx / width()) * 18 })
        top.style.setProperty('--swipe', (dx / width()).toFixed(3))
        progress = clamp(Math.abs(dx) / (width() * 0.6), 0, 1)
        layout(false)
      },
      onEnd: (end, canceled) => {
        delete top.dataset.dragging
        const vx = tx.velocity(end.timeStamp)
        const vy = ty.velocity(end.timeStamp)
        const projected = dx + projectDistance(vx, 0.998)
        if (!canceled && Math.abs(projected) > width() * 0.55) return leave(top, projected > 0 ? 1 : -1, dx, dy * 0.5, vx, vy)
        // Snap back, carrying the release velocity.
        track(top, spring(dx, 0, vx, (x) => { set(top, { x, rotate: (x / width()) * 18 }); top.style.setProperty('--swipe', (x / width()).toFixed(3)) }, { response: 0.38, damping: 0.62 }))
        track(top, spring(dy * 0.5, 0, vy, (y) => set(top, { y }), { response: 0.38, damping: 0.7 }))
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
      if (top) leave(top, dir, 0, 0, dir * 2.2, -0.3)
    },
    destroy() {
      root.removeEventListener('pointerdown', onDown)
      observer.disconnect()
      stopDrag?.()
      for (const el of runs.keys()) stopAll(el)
    },
  }
}
