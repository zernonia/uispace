// A launch countdown: days, hours, minutes and seconds, each digit rolling as it changes, and a
// button. When the time comes the clock gives way to a "live" line.
import { store } from '../store'

type Options = { title: string; subtitle?: string; until: number | string; button?: string; live?: string; onAction?: (e: { live: boolean }) => void }

const UNITS = [['days', 86400], ['hours', 3600], ['minutes', 60], ['seconds', 1]] as const

export function createCtaCountdown(options: Options) {
  let opts = options
  let timer: ReturnType<typeof setInterval> | undefined
  const target = () => (typeof opts.until === 'number' ? opts.until : Date.parse(opts.until))
  const view = () => {
    let left = Math.max(0, Math.floor((target() - Date.now()) / 1000))
    const done = left <= 0 || Number.isNaN(left)
    const units = UNITS.map(([label, size]) => {
      const v = Math.floor(left / size)
      left -= v * size
      const text = String(v).padStart(2, '0')
      return { id: label, label, value: text, digits: text.split('').map((d, i) => ({ id: `${i}-${d}`, d })) }
    })
    return { units, done, spoken: units.map((u) => `${Number(u.value)} ${u.label}`).join(', ') }
  }
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', button: options.button ?? 'Notify me', live: options.live ?? 'We’re live. Come and see what’s new.', ...view() })
  const tick = () => {
    s.set(view())
    if (s.getState().done) clearInterval(timer)
  }
  return {
    ...s,
    mount(_el?: HTMLElement) {
      clearInterval(timer)
      timer = setInterval(tick, 1000)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setUntil(v: number | string) {
      opts = { ...opts, until: v }
      s.set(view())
      clearInterval(timer)
      timer = setInterval(tick, 1000)
    },
    setButton: (v: string | undefined) => s.set({ button: v ?? 'Notify me' }),
    setLive: (v: string | undefined) => s.set({ live: v ?? 'We’re live. Come and see what’s new.' }),
    act() {
      opts.onAction?.({ live: s.getState().done })
    },
    destroy() {
      clearInterval(timer)
    },
  }
}
