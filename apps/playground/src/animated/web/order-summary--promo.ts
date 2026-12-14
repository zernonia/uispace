// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrderSummary, type OrderSummaryElement } from '@registry/web/order-summary'
import { log } from '../../components/web/log'
import { cart } from '../items'

export function mount(root: HTMLElement) {
  defineOrderSummary()

  const el = document.createElement('us-order-summary') as OrderSummaryElement
  const apply = () => {
    el.lines = cart
    el.codes = { SPRING: 0.1 }
  }
  apply()

  el.addEventListener('checkout', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Checkout: ${e.total}`)
  })
  root.append(el)
}
