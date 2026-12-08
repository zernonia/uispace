// Bar list: ranked rows (pages, sources, countries) with a bar behind each label as wide as its
// share of the top value. Bars grow in one after another and ease to new widths; the first
// few show, with a button for the rest.
import { store } from '../store'
import { formatter } from './chart-scale'
import { whenVisible } from './chart-kit'

export interface BarListItem { label: string; value: number; detail?: string }
type Options = { data: BarListItem[]; limit?: number; valueLabel?: string; format?: Intl.NumberFormatOptions }

export function createBarList(options: Options) {
  let opts = options
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let all = false
  let shown = false
  let stops: (() => void)[] = []
  const build = () => {
    const sorted = [...data].sort((a, b) => b.value - a.value)
    const top = Math.max(1, sorted[0]?.value ?? 1)
    const total = sorted.reduce((n, d) => n + d.value, 0) || 1
    const limit = opts.limit ?? 5
    const rows = all ? sorted : sorted.slice(0, limit)
    return {
      rows: rows.map((d, i) => ({ id: d.label, label: d.label, detail: d.detail ?? '', value: fmt(d.value), share: `${Math.round((d.value / total) * 100)}%`, width: `${shown ? (Math.max(0, d.value) / top) * 100 : 0}%`, index: i, rank: `${i + 1}` })),
      more: !all && sorted.length > limit,
      rest: `Show all ${sorted.length}`,
      valueLabel: opts.valueLabel ?? 'Value',
    }
  }
  const s = store(build())
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        shown = true
        s.set(build())
      })))
    },
    setData(v: BarListItem[]) {
      data = v ?? []
      s.set(build())
    },
    setLimit(v: number | undefined) {
      opts = { ...opts, limit: v }
      s.set(build())
    },
    setValueLabel(v: string | undefined) {
      opts = { ...opts, valueLabel: v }
      s.set(build())
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build())
    },
    showAll() {
      all = true
      s.set(build())
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
