// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePricingDial, type PricingDialElement } from '@registry/web/pricing-dial'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  definePricingDial()

  const el = document.createElement('us-pricing-dial') as PricingDialElement
  const apply = () => {
    el.heading = 'Pay for the seats you use'
    el.subheading = 'Turn the dial.'
    el.perSeat = 12
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.seats} seats, ${e.total}`)
  })
  root.append(el)
}
