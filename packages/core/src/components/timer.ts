// Timer: a countdown with a ring that drains, start / pause / reset, and a pulse when it
// ends. Time is measured from the clock, so it stays right when the tab sleeps.
import { store } from '../store'

const fmt = (ms: number) => {
  const total = Math.ceil(ms / 1000)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function createTimer(options: { duration: number; onComplete?: (e: { duration: number }) => void }) {
  let opts = options
  let duration = Math.max(1, options.duration ?? 60) * 1000
  let left = duration
  let endsAt = 0
  let frame = 0
  const snap = (running: boolean, done = false) => ({ running, done, text: fmt(left), progress: 1 - left / duration, label: `${fmt(left)} left` })
  const s = store(snap(false))
  const tick = () => {
    left = Math.max(0, endsAt - performance.now())
    if (left <= 0) {
      s.set(snap(false, true))
      opts.onComplete?.({ duration: duration / 1000 })
      return
    }
    s.set(snap(true))
    frame = requestAnimationFrame(tick)
  }
  const api = {
    ...s,
    mount(_root?: HTMLElement) {},
    setOptions(next: { onComplete?: (e: { duration: number }) => void }) {
      opts = { ...opts, ...next }
    },
    setDuration(next: number) {
      cancelAnimationFrame(frame)
      duration = Math.max(1, next ?? 60) * 1000
      left = duration
      s.set(snap(false))
    },
    toggle() {
      if (s.getState().running) {
        cancelAnimationFrame(frame)
        s.set(snap(false))
        return
      }
      if (left <= 0) left = duration
      endsAt = performance.now() + left
      s.set(snap(true))
      frame = requestAnimationFrame(tick)
    },
    reset() {
      cancelAnimationFrame(frame)
      left = duration
      s.set(snap(false))
    },
    destroy() {
      cancelAnimationFrame(frame)
    },
  }
  return api
}
