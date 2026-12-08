// Stats: big numbers that count up from zero when the section scrolls into view.
import { animate } from 'animejs'
import { store } from '../store'
import { onVisible } from './reveal'

export interface Stat { id: string; value: number; label: string; prefix?: string; suffix?: string; decimals?: number }

export function createStatsCounters(options: { heading?: string; subtitle?: string; items: Stat[] }) {
  let items = options.items ?? []
  let progress = 0
  let stop = () => {}
  const show = () => items.map((it, index) => {
    const v = it.value * progress
    return { id: it.id, label: it.label, index, text: `${it.prefix ?? ''}${v.toLocaleString(undefined, { minimumFractionDigits: it.decimals ?? 0, maximumFractionDigits: it.decimals ?? 0 })}${it.suffix ?? ''}`, final: `${it.prefix ?? ''}${it.value.toLocaleString()}${it.suffix ?? ''}` }
  })
  const s = store({ heading: options.heading ?? '', subtitle: options.subtitle ?? '', items: show() })
  const run = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress = 1
      return s.set({ items: show() })
    }
    const t = { p: 0 }
    animate(t, { p: 1, duration: 1600, ease: 'outExpo', onUpdate: () => {
      progress = t.p
      s.set({ items: show() })
    } })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, run, 0.3)
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems(v: Stat[]) {
      items = v ?? []
      s.set({ items: show() })
    },
    destroy() {
      stop()
    },
  }
}
