// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePricingSingle, type PricingSingleElement } from '@registry/web/pricing-single'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  definePricingSingle()

  const el = document.createElement('us-pricing-single') as PricingSingleElement
  const apply = () => {
    el.plan = 'Team'
    el.text = 'Everything in uispace for the whole team: every block and template, and updates for as long as you stay.'
    el.monthly = 24
    el.yearly = 19
    el.features = ['All 240+ components', 'Every block and template', 'Private Figma kit', 'Priority support']
  }
  apply()

  el.addEventListener('choose', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.seats} seats, ${e.yearly ? "yearly" : "monthly"}: $${e.total}/mo`)
  })
  root.append(el)
}
