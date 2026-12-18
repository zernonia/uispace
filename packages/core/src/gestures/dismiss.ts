// Drag-to-dismiss for an open lightbox: the photo follows the finger and shrinks, the
// backdrop fades with distance; a flick or long pull dismisses (the framework then closes,
// and createLayoutGroup morphs the photo from where it was dropped back into its tile),
// anything less springs back with the release velocity.
import { set } from 'animejs'
import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { createVelocityTracker } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'

export function bindDragDismiss(el: HTMLElement, opts: { backdrop?: HTMLElement | null; onDismiss: () => void }) {
  // Corners stay the size CSS gives them on screen while the photo shrinks.
  const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
  let runs: SpringRun[] = []
  let stopDrag: (() => void) | undefined
  const reach = () => (el.parentElement?.clientHeight || 400) * 0.5

  const paint = (x: number, y: number) => {
    const d = clamp(Math.hypot(x, y) / reach(), 0, 1)
    const scale = 1 - d * 0.32
    set(el, { x, y, scale })
    el.style.borderRadius = `${radius / scale}px`
    if (opts.backdrop) opts.backdrop.style.opacity = String(1 - d * 0.85)
  }

  const onDown = (e: PointerEvent) => {
    if (!(e.target instanceof Element) || e.target.closest('button')) return
    runs.forEach((r) => r.stop())
    const tx = createVelocityTracker()
    const ty = createVelocityTracker()
    let dx = 0, dy = 0
    stopDrag = bindDrag(el, e, {
      threshold: dragThreshold,
      onMove: (s) => {
        dx = s.x - e.clientX
        dy = s.y - e.clientY
        tx.add(s.event.timeStamp, s.x)
        ty.add(s.event.timeStamp, s.y)
        paint(dx, dy)
      },
      onEnd: (end, canceled) => {
        const vx = tx.velocity(end.timeStamp)
        const vy = ty.velocity(end.timeStamp)
        const speed = Math.hypot(vx, vy)
        if (!canceled && (Math.hypot(dx, dy) > reach() * 0.35 || speed > 0.6)) return opts.onDismiss()
        let x = dx, y = dy
        runs = [
          spring(dx, 0, vx, (v) => { x = v; paint(x, y) }, { response: 0.34, damping: 0.75, el }),
          spring(dy, 0, vy, (v) => { y = v; paint(x, y) }, { response: 0.34, damping: 0.75, el }),
        ]
      },
    })
  }
  el.addEventListener('pointerdown', onDown)
  return () => { el.removeEventListener('pointerdown', onDown); stopDrag?.(); runs.forEach((r) => r.stop()) }
}
