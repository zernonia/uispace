// Pricing with a monthly / yearly switch: the pill slides, the prices count to their new
// amounts, and the featured plan stands forward.
import { animate } from 'animejs'
import { store } from '../store'

export interface Plan { id: string; name: string; monthly: number; yearly: number; blurb: string; features: string[]; featured?: boolean; cta?: string; /** Said after the price instead of “/ month”, e.g. “per lesson”: a price that doesn't change with the switch. */ per?: string }
type Options = { title: string; subtitle?: string; plans: Plan[]; yearly?: boolean; currency?: string; onSelect?: (e: { plan: string; yearly: boolean }) => void }

export function createPricingToggle(options: Options) {
  let opts = options
  let plans = options.plans ?? []
  let yearly = !!options.yearly
  const shown = new Map<string, number>()
  const money = () => new Intl.NumberFormat(undefined, { style: 'currency', currency: opts.currency ?? 'USD', maximumFractionDigits: 0 })
  const cards = () =>
    plans.map((p) => ({ id: p.id, name: p.name, blurb: p.blurb, featured: !!p.featured, cta: p.cta ?? 'Choose plan', price: money().format(shown.get(p.id) ?? (yearly ? p.yearly : p.monthly)), per: p.per ?? (yearly ? '/ year' : '/ month'), features: p.features.map((f, i) => ({ id: `${i}`, text: f })) }))
  const periods = () => plans.some((p) => !p.per)
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', yearly, periods: periods(), cards: cards() })
  const tween = () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    for (const p of plans) {
      const to = yearly ? p.yearly : p.monthly
      const from = { v: shown.get(p.id) ?? to }
      if (reduce) {
        shown.set(p.id, to)
        continue
      }
      animate(from, { v: to, duration: 600, ease: 'outExpo', onUpdate: () => {
        shown.set(p.id, Math.round(from.v))
        s.set({ cards: cards() })
      } })
    }
    s.set({ yearly, cards: cards() })
  }
  return {
    ...s,
    mount(_el?: HTMLElement) {},
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPlans(v: Plan[]) {
      plans = v ?? []
      shown.clear()
      s.set({ periods: periods(), cards: cards() })
    },
    setYearly(v: boolean | undefined) {
      if (!!v === yearly) return
      yearly = !!v
      tween()
    },
    setCurrency(v: string | undefined) {
      opts = { ...opts, currency: v }
      s.set({ cards: cards() })
    },
    toggle(next?: boolean) {
      const v = next ?? !yearly
      if (v === yearly) return
      yearly = v
      tween()
    },
    choose(id: string) {
      opts.onSelect?.({ plan: id, yearly })
    },
    destroy() {},
  }
}
