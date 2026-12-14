// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePricingToggle, type PricingToggleElement } from '@registry/web/pricing-toggle'
import { log } from '../../components/web/log'
import { plans } from '../items'

export function mount(root: HTMLElement) {
  definePricingToggle()

  const el = document.createElement('us-pricing-toggle') as PricingToggleElement
  const apply = () => {
    el.title = 'Simple pricing'
    el.subtitle = 'Start free. Upgrade when your team grows.'
    el.plans = plans
    el.yearly = true
    el.currency = 'EUR'
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Chose ${e.plan}, ${e.yearly ? "yearly" : "monthly"}`)
  })
  root.append(el)
}
