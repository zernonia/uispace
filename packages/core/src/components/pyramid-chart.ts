// Pyramid chart (a population pyramid, or any two sides compared row by row): bars grow out to
// the left and right of a centre column of labels, on one shared scale. Pointing at a row, or the
// arrow keys, lights it and shows both values with their difference; a side's heading toggles it.
import { store } from '../store'
import { formatter, niceMax } from './chart-scale'
import { navigate, whenVisible, seriesColor } from './chart-kit'

export interface PyramidRow { label: string; left: number; right: number }
type Options = { data: PyramidRow[]; left?: string; right?: string; format?: Intl.NumberFormatOptions }

export function createPyramidChart(options: Options) {
  let data = options.data ?? []
  let names = { left: options.left ?? 'Left', right: options.right ?? 'Right' }
  let fmt = formatter(options.format)
  let active = -1
  let grown = false
  const off = { left: false, right: false }
  let stops: (() => void)[] = []
  const build = () => {
    const top = niceMax(Math.max(1, ...data.flatMap((r) => [off.left ? 0 : r.left, off.right ? 0 : r.right])))
    const sum = { left: data.reduce((n, r) => n + r.left, 0) || 1, right: data.reduce((n, r) => n + r.right, 0) || 1 }
    const w = (v: number, hide: boolean) => `${grown && !hide ? (Math.max(0, v) / top) * 100 : 0}%`
    const rows = data.map((r, i) => ({
      id: `${i}-${r.label}`,
      label: r.label,
      index: i,
      left: w(r.left, off.left),
      right: w(r.right, off.right),
      leftValue: fmt(r.left),
      rightValue: fmt(r.right),
      active: i === active,
      dim: active >= 0 && i !== active,
    }))
    const r = data[active]
    return {
      rows,
      sides: [
        { id: 'left', label: names.left, color: seriesColor(0), on: !off.left, total: fmt(sum.left) },
        { id: 'right', label: names.right, color: seriesColor(1), on: !off.right, total: fmt(sum.right) },
      ],
      ticks: [1, 0.5].map((f) => ({ id: String(f), label: fmt(top * f), at: `${f * 100}%` })),
      tip: r
        ? {
          label: r.label,
          y: ((active + 0.5) / (data.length || 1)) * 100,
          rows: [
            { id: 'left', label: names.left, color: seriesColor(0), value: `${fmt(r.left)} · ${((r.left / sum.left) * 100).toFixed(1)}%` },
            { id: 'right', label: names.right, color: seriesColor(1), value: `${fmt(r.right)} · ${((r.right / sum.right) * 100).toFixed(1)}%` },
          ],
          diff: r.left === r.right ? 'Even' : `${r.left > r.right ? names.left : names.right} by ${fmt(Math.abs(r.left - r.right))}`,
        }
        : null,
      summary: `${names.left} and ${names.right} by ${data.length} rows. ${data.map((x) => `${x.label}: ${names.left} ${fmt(x.left)}, ${names.right} ${fmt(x.right)}`).join('; ')}`,
    }
  }
  const s = store(build())
  const refresh = () => s.set(build())
  const setActive = (i: number) => {
    if (i === active) return
    active = i
    refresh()
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(navigate(el?.querySelector('[data-slot="pyramid-chart-plot"]') as HTMLElement, { count: () => data.length, active: () => active, set: setActive, vertical: true, pick: (_fx, fy) => Math.max(0, Math.min(data.length - 1, Math.floor(fy * data.length))) }))
      stops.push(whenVisible(el, () => requestAnimationFrame(() => {
        grown = true
        refresh()
      })))
    },
    /** Shows or hides one side ('left' or 'right'); one always stays. */
    toggle(side: string) {
      if (side !== 'left' && side !== 'right') return
      const other = side === 'left' ? 'right' : 'left'
      if (!off[side] && off[other]) return
      off[side] = !off[side]
      refresh()
    },
    setData(v: PyramidRow[]) {
      data = v ?? []
      active = -1
      refresh()
    },
    setLeft(v: string | undefined) {
      names = { ...names, left: v ?? 'Left' }
      refresh()
    },
    setRight(v: string | undefined) {
      names = { ...names, right: v ?? 'Right' }
      refresh()
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      refresh()
    },
    destroy() {
      stops.forEach((f) => f())
      stops = []
    },
  }
}
