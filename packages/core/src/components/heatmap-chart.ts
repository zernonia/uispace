// Activity heatmap: a year (or any span) of days as a grid of weeks, each day's shade set by
// its value. Columns ripple in from the left, and the day under the pointer (or chosen with
// the arrow keys, up and down a week, left and right across weeks) shows its date and value.
import { store } from '../store'
import { formatter } from './chart-scale'
import { navigate, whenVisible } from './chart-kit'

export interface HeatDatum { date: string; value: number }
type Options = { data: HeatDatum[]; unit?: string; levels?: number; format?: Intl.NumberFormatOptions }

const DAY = 864e5
const iso = (t: number) => new Date(t).toISOString().slice(0, 10)

export function createHeatmapChart(options: Options) {
  let opts = options
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let active = -1
  let shown = false
  let stops: (() => void)[] = []
  const days = () => {
    if (!data.length) return { list: [] as { t: number; v: number }[], first: 0 }
    const map = new Map(data.map((d) => [d.date.slice(0, 10), d.value]))
    const ts = data.map((d) => Date.parse(d.date.slice(0, 10)))
    const start = Math.min(...ts)
    const end = Math.max(...ts)
    // Start on the Sunday on or before the first day, so rows are weekdays.
    const first = start - new Date(start).getUTCDay() * DAY
    const list = []
    for (let t = first; t <= end; t += DAY) list.push({ t, v: map.get(iso(t)) ?? 0 })
    return { list, first }
  }
  const build = () => {
    const { list } = days()
    const levels = Math.max(2, opts.levels ?? 4)
    const max = Math.max(1, ...list.map((d) => d.v))
    const unit = opts.unit ?? ''
    const date = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    const month = new Intl.DateTimeFormat(undefined, { month: 'short', timeZone: 'UTC' })
    const weeks = Math.ceil(list.length / 7)
    const months: { id: string; label: string; col: number }[] = []
    list.forEach((d, i) => {
      const day = new Date(d.t).getUTCDate()
      if (i % 7 === 0 && (day <= 7 || i === 0)) months.push({ id: `${i}`, label: month.format(d.t), col: Math.floor(i / 7) + 1 })
    })
    const total = list.reduce((n, d) => n + d.v, 0)
    const hit = list[active]
    return {
      cells: list.map((d, i) => ({ id: iso(d.t), level: d.v <= 0 ? 0 : Math.min(levels, Math.ceil((d.v / max) * levels)), p: `${d.v <= 0 ? 0 : Math.min(levels, Math.ceil((d.v / max) * levels)) / levels}`, col: Math.floor(i / 7) + 1, row: (i % 7) + 1, delay: `${Math.floor(i / 7) * 18}ms`, active: i === active })),
      weeks,
      months: months.filter((m, i) => !i || m.col - months[i - 1].col >= 3),
      scale: Array.from({ length: levels + 1 }, (_, l) => ({ id: `${l}`, level: l, p: `${l / levels}` })),
      tip: hit ? { text: `${fmt(hit.v)}${unit ? ` ${unit}` : ''}`, date: date.format(hit.t), col: Math.floor(active / 7) + 1, row: (active % 7) + 1, side: Math.floor(active / 7) / weeks > 0.6 ? 'left' : 'right' } : null,
      total: `${fmt(total)}${unit ? ` ${unit}` : ''}`,
      shown,
      summary: `${fmt(total)}${unit ? ` ${unit}` : ''} over ${list.length} days, busiest ${(() => { const b = list.reduce((a, d) => (d.v > a.v ? d : a), list[0] ?? { t: 0, v: 0 }); return b ? `${date.format(b.t)} with ${fmt(b.v)}` : '' })()}. Use the arrow keys to read each day.`,
    }
  }
  const s = store(build())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    s.set(build())
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      const plot = el?.querySelector<HTMLElement>('[data-slot="heatmap-chart-plot"]')
      stops.push(navigate(plot, {
        count: () => days().list.length,
        active: () => active,
        set: setActive,
        pick: (fx, fy) => {
          const n = days().list.length
          const weeks = Math.ceil(n / 7)
          const i = Math.floor(fx * weeks) * 7 + Math.floor(fy * 7)
          return i >= 0 && i < n ? i : -1
        },
      }))
      // Up and down move a day; left and right move a week.
      const week = (e: KeyboardEvent) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
        e.preventDefault()
        e.stopImmediatePropagation()
        const n = days().list.length
        const a = active < 0 ? 0 : active
        setActive(Math.max(0, Math.min(n - 1, a + (e.key === 'ArrowRight' ? 7 : -7))))
      }
      plot?.addEventListener('keydown', week, { capture: true })
      stops.push(() => plot?.removeEventListener('keydown', week, { capture: true }))
      stops.push(whenVisible(el, () => {
        shown = true
        s.set(build())
      }))
    },
    setData(v: HeatDatum[]) {
      data = v ?? []
      active = -1
      s.set(build())
    },
    setUnit(v: string | undefined) {
      opts = { ...opts, unit: v }
      s.set(build())
    },
    setLevels(v: number | undefined) {
      opts = { ...opts, levels: v }
      s.set(build())
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build())
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
