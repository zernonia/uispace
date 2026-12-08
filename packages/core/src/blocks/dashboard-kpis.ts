// Dashboard KPIs: metric cards whose numbers count up when the row scrolls into view, each
// with its change and a sparkline of the trend.
import { animate } from 'animejs'
import { store } from '../store'
import { onVisible } from './reveal'

export interface Kpi { id: string; label: string; value: number; prefix?: string; suffix?: string; decimals?: number; delta?: number; trend?: number[]; hint?: string; better?: 'up' | 'down' }

export function createDashboardKpis(options: { heading?: string; items: Kpi[] }) {
  let items = options.items ?? []
  let progress = 0
  let stop = () => {}
  const fmt = (k: Kpi, v: number) => `${k.prefix ?? ''}${v.toLocaleString(undefined, { minimumFractionDigits: k.decimals ?? 0, maximumFractionDigits: k.decimals ?? 0 })}${k.suffix ?? ''}`
  const view = () => items.map((k, index) => {
    const d = k.delta ?? 0
    // Green when the change is good: a fall is good for churn or load time (better: 'down').
    const good = k.better === 'down' ? d <= 0 : d >= 0
    return { good, tone: (good ? 'up' : 'down') as 'up' | 'down', id: k.id, label: k.label, hint: k.hint ?? '', index, text: fmt(k, k.value * progress), final: fmt(k, k.value), up: d >= 0, delta: `${d >= 0 ? '↑' : '↓'} ${Math.abs(d)}%`, deltaLabel: `${d >= 0 ? 'up' : 'down'} ${Math.abs(d)}% on the period before`, trend: k.trend ?? [] }
  })
  const s = store({ heading: options.heading ?? '', items: view(), visible: false })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => {
        s.set({ visible: true })
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          progress = 1
          return s.set({ items: view() })
        }
        const t = { p: 0 }
        animate(t, { p: 1, duration: 1300, ease: 'outExpo', onUpdate: () => {
          progress = t.p
          s.set({ items: view() })
        } })
      }, 0.2)
    },
    setHeading: (v: string | undefined) => s.set({ heading: v ?? '' }),
    setItems(v: Kpi[]) {
      items = v ?? []
      s.set({ items: view() })
    },
    destroy() {
      stop()
    },
  }
}
