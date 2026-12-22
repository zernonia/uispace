// Stat cards: each number counts up when the section comes into view, its sparkline draws in
// beside it, and a pill shows the change, green up or red down.
import { animate } from 'animejs'
import { store } from '../store'
import { onVisible } from './reveal'

export interface StatCard { id: string; label: string; value: number; prefix?: string; suffix?: string; decimals?: number; delta?: number; trend?: number[]; /** Which way is good news. Default 'up'; 'down' for things like failures or load time. */ better?: 'up' | 'down' }

const line = (trend: number[]) => {
  if (trend.length < 2) return ''
  const lo = Math.min(...trend)
  const hi = Math.max(...trend)
  const y = (v: number) => (hi === lo ? 16 : 30 - ((v - lo) / (hi - lo)) * 28)
  return trend.map((v, i) => `${i ? 'L' : 'M'}${((i / (trend.length - 1)) * 100).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
}

export function createStatsCards(options: { heading?: string; items: StatCard[] }) {
  let items = options.items ?? []
  let progress = 0
  let stop = () => {}
  const fmt = (it: StatCard, v: number) => `${it.prefix ?? ''}${v.toLocaleString(undefined, { minimumFractionDigits: it.decimals ?? 0, maximumFractionDigits: it.decimals ?? 0 })}${it.suffix ?? ''}`
  const view = () => items.map((it, index) => {
    const d = it.delta ?? 0
    return { id: it.id, label: it.label, index, text: fmt(it, it.value * progress), final: fmt(it, it.value), up: d === 0 || d > 0 === (it.better !== 'down'), delta: `${d >= 0 ? '+' : '−'}${Math.abs(d)}%`, deltaLabel: `${d >= 0 ? 'Up' : 'Down'} ${Math.abs(d)}%`, path: line(it.trend ?? []), area: line(it.trend ?? []) ? `${line(it.trend ?? [])} L100 32 L0 32 Z` : '' }
  })
  const s = store({ heading: options.heading ?? '', items: view(), visible: false })
  const run = () => {
    s.set({ visible: true })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress = 1
      return s.set({ items: view() })
    }
    const t = { p: 0 }
    animate(t, { p: 1, duration: 1400, ease: 'outExpo', onUpdate: () => {
      progress = t.p
      s.set({ items: view() })
    } })
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, run, 0.3)
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setItems(v: StatCard[]) {
      items = v ?? []
      s.set({ items: view() })
    },
    destroy() {
      stop()
    },
  }
}
