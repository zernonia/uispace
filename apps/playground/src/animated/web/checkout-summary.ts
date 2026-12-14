// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCheckoutSummary, type CheckoutSummaryElement } from '@registry/web/checkout-summary'
import { log } from '../../components/web/log'
import { checkoutLines, deliveries } from '../items'

export function mount(root: HTMLElement) {
  defineCheckoutSummary()

  const el = document.createElement('us-checkout-summary') as CheckoutSummaryElement
  const apply = () => {
    el.lines = checkoutLines
    el.deliveries = deliveries
  }
  apply()

  el.addEventListener('place', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Placed $${e.total} (${e.delivery})`)
  })
  root.append(el)
}
