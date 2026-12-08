// Mini calendar: a week strip. Arrows (or swiping) move a week at a time with the days
// sliding across; pick a day. Today is marked.
import { animate } from 'animejs'
import { store } from '../store'

export interface MiniDay { iso: string; weekday: string; day: number; today: boolean; selected: boolean; label: string }

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const startOfWeek = (d: Date) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7))
  return x
}

export function createMiniCalendar(options: { value?: string; locale?: string; onValueChange?: (e: { value: string }) => void }) {
  let opts = options
  let value = options.value ?? iso(new Date())
  let week = startOfWeek(new Date(`${value}T12:00:00`))
  let root: HTMLElement | undefined
  const build = () => {
    const today = iso(new Date())
    const wd = new Intl.DateTimeFormat(opts.locale, { weekday: 'short' })
    const full = new Intl.DateTimeFormat(opts.locale, { weekday: 'long', month: 'long', day: 'numeric' })
    const days: MiniDay[] = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(week)
      d.setDate(d.getDate() + i)
      return { iso: iso(d), weekday: wd.format(d), day: d.getDate(), today: iso(d) === today, selected: iso(d) === value, label: full.format(d) }
    })
    const month = new Intl.DateTimeFormat(opts.locale, { month: 'long', year: 'numeric' }).format(new Date(week.getTime() + 3 * 864e5))
    return { days, month, value }
  }
  const s = store(build())
  const shift = (dir: number) => {
    week = new Date(week.getFullYear(), week.getMonth(), week.getDate() + 7 * dir)
    s.set(build())
    const strip = root?.querySelector<HTMLElement>('[data-slot="mini-calendar-days"]')
    if (strip && !matchMedia('(prefers-reduced-motion: reduce)').matches) animate(strip, { translateX: [dir * 40, 0], opacity: [0, 1], duration: 320, ease: 'outCubic' })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
    },
    setOptions(next: { onValueChange?: (e: { value: string }) => void }) {
      opts = { ...opts, ...next }
    },
    setValue(next: string | undefined) {
      if (!next || next === value) return
      value = next
      week = startOfWeek(new Date(`${value}T12:00:00`))
      s.set(build())
    },
    setLocale(next: string | undefined) {
      opts = { ...opts, locale: next }
      s.set(build())
    },
    previous: () => shift(-1),
    next: () => shift(1),
    today() {
      value = iso(new Date())
      week = startOfWeek(new Date())
      s.set(build())
      opts.onValueChange?.({ value })
    },
    select(day: string) {
      value = day
      s.set(build())
      opts.onValueChange?.({ value })
    },
    destroy() {},
  }
}
