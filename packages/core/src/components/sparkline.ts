// Sparkline: a word-sized trend line for tables and stat cards. It draws itself in, ends on a
// dot that breathes, and colours itself by direction (up or down) unless you choose a tone.
import { store } from '../store'
import { formatter } from './chart-scale'
import { tweener, whenVisible, smoothPath } from './chart-kit'

type Options = { data: number[]; label?: string; tone?: 'auto' | 'neutral' | 'up' | 'down'; format?: Intl.NumberFormatOptions }

export function createSparkline(options: Options) {
  let opts = options
  let data = options.data ?? []
  let fmt = formatter(options.format)
  let started = false
  let stops: (() => void)[] = []
  const build = (shown: number[]) => {
    const lo = Math.min(...data)
    const hi = Math.max(...data)
    const pts = shown.map((v, i) => ({ x: data.length > 1 ? (i / (data.length - 1)) * 100 : 50, y: hi === lo ? 16 : 29 - ((v - lo) / (hi - lo)) * 26 }))
    const line = smoothPath(pts)
    const last = pts.at(-1) ?? { x: 100, y: 16 }
    const first = data[0] ?? 0
    const end = data.at(-1) ?? 0
    const dir = end > first ? 'up' : end < first ? 'down' : 'neutral'
    const tone = !opts.tone || opts.tone === 'auto' ? dir : opts.tone
    return {
      line,
      area: pts.length ? `${line} L100,32 L0,32 Z` : '',
      dotX: `${last.x}%`,
      dotY: `${(last.y / 32) * 100}%`,
      tone,
      aria: `${opts.label ? `${opts.label}: ` : ''}${dir === 'up' ? 'up' : dir === 'down' ? 'down' : 'flat'} from ${fmt(first)} to ${fmt(end)}`,
    }
  }
  const flat = () => data.map(() => (Math.min(...data) + Math.max(...data)) / 2)
  const tw = tweener((v) => s.set(build(v)), 900)
  const s = store(build(data.length ? flat() : []))
  return {
    ...s,
    mount(el?: HTMLElement) {
      stops.push(whenVisible(el, () => {
        started = true
        tw.to(data, { from: flat() })
      }))
    },
    setData(v: number[]) {
      data = v ?? []
      if (started) tw.to(data)
      else s.set(build(flat()))
    },
    setLabel(v: string | undefined) {
      opts = { ...opts, label: v }
      s.set(build(started ? tw.values : flat()))
    },
    setTone(v: Options['tone']) {
      opts = { ...opts, tone: v }
      s.set(build(started ? tw.values : flat()))
    },
    setFormat(v: Intl.NumberFormatOptions | undefined) {
      fmt = formatter(v)
      s.set(build(started ? tw.values : flat()))
    },
    destroy() {
      tw.stop()
      stops.forEach((f) => f())
      stops = []
    },
  }
}
