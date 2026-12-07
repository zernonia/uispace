// Bottom sheet: snap points, rubber-band past both ends, flick to the projected snap,
// backdrop and the page behind react to how open it is, and the list inside only scrolls
// once the sheet is fully open (dragging down at the list's top pulls the sheet instead).
import { set } from 'animejs'
import { bindDrag, dragThreshold } from '@ui-sdk/core'
import { createVelocityTracker, projectDistance, rubberBand } from '@ui-sdk/core/gesture'
import { spring, clamp, type SpringRun } from '../physics'

export interface SheetController { snapTo(index: number): void; destroy(): void }

export function bindSheet(
  sheet: HTMLElement,
  opts: { snaps: number[]; initial?: number; backdrop?: HTMLElement | null; behind?: HTMLElement | null; onSnap?: (index: number) => void },
): SheetController {
  const container = sheet.parentElement as HTMLElement
  const last = opts.snaps.length - 1
  const offset = (i: number) => sheet.offsetHeight - opts.snaps[i] * container.clientHeight
  let index = clamp(opts.initial ?? 0, 0, last)
  let y = offset(index)
  let run: SpringRun | undefined
  let stopDrag: (() => void) | undefined

  const paint = (value: number) => {
    y = value
    set(sheet, { y: value })
    const open = clamp((offset(0) - value) / (offset(0) - offset(last)), 0, 1)
    if (opts.backdrop) {
      opts.backdrop.style.opacity = (open * 0.5).toFixed(3)
      opts.backdrop.style.pointerEvents = open > 0.4 ? 'auto' : 'none'
    }
    if (opts.behind) {
      // iOS-style: the page behind recedes as the sheet takes over.
      const deep = clamp((open - 0.5) * 2, 0, 1)
      set(opts.behind, { scale: 1 - deep * 0.07, y: deep * 10 })
      opts.behind.style.borderRadius = `${deep * 16}px`
    }
    sheet.style.setProperty('--open', open.toFixed(3))
  }

  const nearest = (value: number) => {
    let best = 0
    opts.snaps.forEach((_, i) => { if (Math.abs(offset(i) - value) < Math.abs(offset(best) - value)) best = i })
    return best
  }

  const settle = (i: number, velocity: number) => {
    index = i
    sheet.dataset.snap = String(i)
    sheet.toggleAttribute('data-full', i === last)
    opts.onSnap?.(i)
    run?.stop()
    run = spring(y, offset(i), velocity, paint, { response: 0.36, damping: 0.82 })
  }

  const onDown = (e: PointerEvent) => {
    if (!(e.target instanceof Element) || e.target.closest('button')) return
    const scroller = e.target.closest<HTMLElement>('[data-sheet-scroll]')
    run?.stop()
    const startY = y
    const tracker = createVelocityTracker()
    stopDrag = bindDrag(sheet, e, {
      threshold: dragThreshold,
      onStart: (move) => {
        // At full height the list owns the gesture, unless it is at its top and the pull is downward.
        if (scroller && index === last) {
          const down = move.clientY > e.clientY
          if (!(down && scroller.scrollTop <= 0)) return false
        }
      },
      onMove: (s) => {
        tracker.add(s.event.timeStamp, s.y)
        const raw = startY + (s.y - e.clientY)
        const min = offset(last)
        const max = offset(0)
        const h = sheet.offsetHeight
        paint(raw < min ? min - rubberBand(min - raw, h) : raw > max ? max + rubberBand(raw - max, h) : raw)
      },
      onEnd: (end) => {
        const v = tracker.velocity(end.timeStamp)
        settle(nearest(y + projectDistance(v, 0.997)), v)
      },
    })
  }
  sheet.addEventListener('pointerdown', onDown)
  const onClickBackdrop = () => settle(0, 0)
  opts.backdrop?.addEventListener('click', onClickBackdrop)
  paint(y)
  sheet.dataset.snap = String(index)

  return {
    snapTo: (i) => settle(clamp(i, 0, last), 0),
    destroy() {
      sheet.removeEventListener('pointerdown', onDown)
      opts.backdrop?.removeEventListener('click', onClickBackdrop)
      stopDrag?.()
      run?.stop()
    },
  }
}
