// Usage-based pricing: drag the slider to your volume and the price counts to match, with the
// filled part of the track following the thumb.
import { animate } from 'animejs'
import { store } from '../store'

export interface PriceStop { value: number; price: number }
type Options = { title: string; subtitle?: string; unit: string; stops: PriceStop[]; index?: number; currency?: string; cta?: string; features?: string[]; onSelect?: (e: { value: number; price: number }) => void }

export function createPricingSlider(options: Options) {
  let opts = options
  let stops = options.stops ?? []
  let index = Math.min(options.index ?? 0, Math.max(stops.length - 1, 0))
  let shown = stops[index]?.price ?? 0
  let tween: { pause(): unknown } | undefined
  let root: HTMLElement | undefined
  const money = (v: number) => new Intl.NumberFormat(undefined, { style: 'currency', currency: opts.currency ?? 'USD', maximumFractionDigits: 0 }).format(v)
  const amount = (v: number) => (v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${+(v / 1e3).toFixed(1)}k` : `${v}`)
  const view = () => {
    const st = stops[index] ?? { value: 0, price: 0 }
    return { index, max: Math.max(stops.length - 1, 0), amount: amount(st.value), valueText: `${amount(st.value)} ${opts.unit}, ${money(st.price)} a month`, price: money(Math.round(shown)), fill: `${stops.length > 1 ? (index / (stops.length - 1)) * 100 : 0}%`, ticks: stops.map((p, i) => ({ id: `${i}`, label: amount(p.value), on: i <= index })) }
  }
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', unit: options.unit ?? '', cta: options.cta ?? 'Start free trial', features: (options.features ?? []).map((f, i) => ({ id: `${i}`, text: f })), ...view() })
  const syncRange = () => {
    const r = root?.querySelector<HTMLInputElement>('[data-slot="pricing-slider-range"]')
    if (r && r.value !== `${index}`) r.value = `${index}`
  }
  const to = (i: number) => {
    index = Math.max(0, Math.min(stops.length - 1, i))
    syncRange()
    const target = stops[index]?.price ?? 0
    tween?.pause()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown = target
      return s.set(view())
    }
    const t = { v: shown }
    tween = animate(t, { v: target, duration: 500, ease: 'outExpo', onUpdate: () => {
      shown = t.v
      s.set(view())
    } })
    s.set(view())
  }
  const onInput = (e: Event) => {
    const t = e.target as HTMLInputElement
    if (t.dataset?.slot === 'pricing-slider-range') to(Number(t.value))
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('input', onInput)
      syncRange()
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setUnit(v: string) {
      opts = { ...opts, unit: v }
      s.set({ unit: v ?? '', ...view() })
    },
    setStops(v: PriceStop[]) {
      stops = v ?? []
      index = Math.min(index, Math.max(stops.length - 1, 0))
      shown = stops[index]?.price ?? 0
      s.set(view())
      syncRange()
    },
    setIndex(v: number | undefined) {
      if (v !== undefined && v !== index) to(v)
    },
    setCurrency(v: string | undefined) {
      opts = { ...opts, currency: v }
      s.set(view())
    },
    setCta: (v: string | undefined) => s.set({ cta: v ?? 'Start free trial' }),
    setFeatures: (v: string[] | undefined) => s.set({ features: (v ?? []).map((f, i) => ({ id: `${i}`, text: f })) }),
    choose() {
      const st = stops[index]
      if (st) opts.onSelect?.({ value: st.value, price: st.price })
    },
    destroy() {
      tween?.pause()
      root?.removeEventListener('input', onInput)
    },
  }
}
