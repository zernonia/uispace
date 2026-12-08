// Relative time: "3 minutes ago" that stays true. It re-renders only when the wording would
// change (every second near now, every minute within the hour, and so on), and the new
// wording slides in.
import { animate } from 'animejs'
import { store } from '../store'

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [['year', 31536e6], ['month', 2592e6], ['week', 6048e5], ['day', 864e5], ['hour', 36e5], ['minute', 6e4], ['second', 1e3]]

function describe(date: Date, locale?: string) {
  const diff = date.getTime() - Date.now()
  const abs = Math.abs(diff)
  const fmt = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  if (abs < 10e3) return { text: fmt.format(0, 'second'), next: 1e3 }
  for (const [unit, ms] of UNITS) {
    if (abs >= ms || unit === 'second') {
      const value = Math.round(diff / ms)
      // Wake when the rounded value would change.
      const next = unit === 'second' ? 1e3 : Math.min(ms - (abs % ms) + 50, 864e5)
      return { text: fmt.format(value, unit), next }
    }
  }
  return { text: '', next: 6e4 }
}

export function createRelativeTime(options: { date: string | number | Date; locale?: string }) {
  let date = new Date(options.date ?? Date.now())
  let locale = options.locale
  let root: HTMLElement | undefined
  let timer = 0
  const snapshot = () => {
    const { text, next } = describe(date, locale)
    return { state: { text, iso: isNaN(date.getTime()) ? '' : date.toISOString(), title: isNaN(date.getTime()) ? '' : date.toLocaleString(locale) }, next }
  }
  const first = snapshot()
  const s = store(first.state)
  const tick = () => {
    clearTimeout(timer)
    const { state, next } = snapshot()
    if (state.text !== s.getState().text || state.iso !== s.getState().iso) {
      s.set(state)
      if (root && !matchMedia('(prefers-reduced-motion: reduce)').matches) animate(root, { opacity: [0.2, 1], translateY: [4, 0], duration: 380, ease: 'outQuad' })
    }
    timer = window.setTimeout(tick, next)
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      tick()
    },
    setDate(next: string | number | Date) {
      date = new Date(next ?? Date.now())
      tick()
    },
    setLocale(next: string | undefined) {
      locale = next
      tick()
    },
    destroy() {
      clearTimeout(timer)
    },
  }
}
