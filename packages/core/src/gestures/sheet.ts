// Bottom sheet: snap points, rubber-band past both ends, flick to the projected snap,
// backdrop and the page behind react to how open it is, and the list inside only scrolls
// once the sheet is fully open (dragging down at the list's top pulls the sheet instead).
// The keyboard gets what a drawer has: the handle is a button (press for the next snap, arrows
// and Home/End to move between them), Escape closes it, opening moves focus in and hiding gives
// it back, and a hidden sheet is inert.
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
  const handle = sheet.querySelector<HTMLElement>('[data-slot="sheet-handle"]')
  const hidden = (i: number) => opts.snaps[i] === 0
  // The lowest snap that shows the sheet.
  const low = Math.max(0, opts.snaps.findIndex((v) => v > 0))
  let opener: HTMLElement | null = null
  let dragged = false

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

  const settle = (i: number, velocity: number, focus = false) => {
    const was = index
    index = i
    if (!hidden(i)) sheet.inert = false
    if (hidden(was) && !hidden(i) && focus) {
      // Opened from outside (a button, the snap prop): focus goes in, and comes back on hiding.
      const at = document.activeElement as HTMLElement | null
      opener = at && !sheet.contains(at) ? at : null
      sheet.focus({ preventScroll: true })
    }
    if (hidden(i) && !hidden(was) && sheet.contains(document.activeElement)) {
      if (opener?.isConnected) opener.focus({ preventScroll: true })
      else (document.activeElement as HTMLElement | null)?.blur()
      opener = null
    }
    sheet.inert = hidden(i)
    sheet.dataset.snap = String(i)
    sheet.toggleAttribute('data-full', i === last)
    opts.onSnap?.(i)
    run?.stop()
    run = spring(y, offset(i), velocity, paint, { response: 0.36, damping: 0.82, el: sheet })
  }

  const onDown = (e: PointerEvent) => {
    if (!(e.target instanceof Element)) return
    const button = e.target.closest('button')
    if (button && button !== handle) return
    dragged = false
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
        dragged = true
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
        // The click a drag ends with isn't a press of the handle.
        setTimeout(() => { dragged = false })
        const v = tracker.velocity(end.timeStamp)
        settle(nearest(y + projectDistance(v, 0.997)), v)
      },
    })
  }
  // The handle: a press steps to the next snap (from the top, back to the lowest open one).
  const onHandle = () => {
    if (dragged) { dragged = false; return }
    settle(index < last ? index + 1 : low, 0)
  }
  const onKey = (e: KeyboardEvent) => {
    let to: number | undefined
    if (e.key === 'Escape' && !hidden(index)) to = hidden(0) ? 0 : low
    else if (e.target === handle) {
      if (e.key === 'ArrowUp') to = Math.min(index + 1, last)
      else if (e.key === 'ArrowDown') to = Math.max(index - 1, 0)
      else if (e.key === 'Home') to = low
      else if (e.key === 'End') to = last
    }
    if (to === undefined) return
    e.preventDefault()
    e.stopPropagation()
    if (to !== index) settle(to, 0)
  }
  sheet.addEventListener('pointerdown', onDown)
  sheet.addEventListener('keydown', onKey)
  handle?.addEventListener('click', onHandle)
  const onClickBackdrop = () => settle(0, 0)
  opts.backdrop?.addEventListener('click', onClickBackdrop)
  paint(y)
  sheet.dataset.snap = String(index)
  sheet.inert = hidden(index)
  if (!sheet.hasAttribute('tabindex')) sheet.tabIndex = -1

  return {
    snapTo: (i) => settle(clamp(i, 0, last), 0, true),
    destroy() {
      sheet.removeEventListener('pointerdown', onDown)
      sheet.removeEventListener('keydown', onKey)
      handle?.removeEventListener('click', onHandle)
      opts.backdrop?.removeEventListener('click', onClickBackdrop)
      stopDrag?.()
      run?.stop()
    },
  }
}
