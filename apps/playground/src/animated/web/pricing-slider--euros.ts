// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePricingSlider, type PricingSliderElement } from '@registry/web/pricing-slider'
import { log } from '../../components/web/log'
import { priceStops, sliderFeatures } from '../items'

export function mount(root: HTMLElement) {
  definePricingSlider()

  const el = document.createElement('us-pricing-slider') as PricingSliderElement
  const apply = () => {
    el.title = 'Pay for what you use'
    el.subtitle = 'Every feature on every plan. The price follows your traffic.'
    el.unit = 'monthly active users'
    el.stops = priceStops
    el.features = sliderFeatures
    el.currency = 'EUR'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.value} for ${e.price}`)
  })
  root.append(el)
}
