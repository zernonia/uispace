// Flip clock: hours, minutes and seconds on split-flap cards; each digit flips down when
// it changes. Shows the time now, or counts down to `to` (ms since epoch).
import { store } from '../store'

export interface FlipDigit { key: string; digit: string; previous: string; flip: number }
export interface FlipClockState { groups: { key: string; digits: FlipDigit[] }[]; label: string }

export function createFlipClock(options: { to?: number } = {}) {
  let to = options.to
  let timer: ReturnType<typeof setTimeout> | undefined
  const flips = new Map<string, number>()
  const read = () => {
    let h: number, m: number, sec: number
    if (to !== undefined) {
      const left = Math.max(0, Math.floor((to - Date.now()) / 1000))
      h = Math.floor(left / 3600) % 100
      m = Math.floor(left / 60) % 60
      sec = left % 60
    } else {
      const d = new Date()
      h = d.getHours(); m = d.getMinutes(); sec = d.getSeconds()
    }
    return [h, m, sec].map((n) => String(n).padStart(2, '0'))
  }
  const make = (prev?: FlipClockState): FlipClockState => {
    const parts = read()
    return {
      label: parts.join(':'),
      groups: parts.map((p, g) => ({
        key: `g${g}`,
        digits: [...p].map((digit, i) => {
          const key = `${g}${i}`
          const old = prev?.groups[g]?.digits[i]
          // A changed digit gets a new flip count, and so a new key: frameworks render a
          // fresh card, whose flip animation plays from the start.
          if (old && old.digit !== digit) flips.set(key, (flips.get(key) ?? 0) + 1)
          const flip = flips.get(key) ?? 0
          return { key: `${key}-${flip}`, digit, previous: old && old.digit !== digit ? old.digit : old?.previous ?? digit, flip }
        }),
      })),
    }
  }
  const s = store<FlipClockState>(make())
  const tick = () => {
    s.set(make(s.getState()))
    timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
  }
  return {
    ...s,
    mount(_root?: HTMLElement) {
      timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    },
    setTo(next: number | undefined) {
      to = next
      s.set(make(s.getState()))
    },
    destroy: () => clearTimeout(timer),
  }
}
