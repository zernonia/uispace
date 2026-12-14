// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePricingCompare, type PricingCompareElement } from '@registry/web/pricing-compare'
import { comparePlans, compareRows } from '../items'

export function mount(root: HTMLElement) {
  definePricingCompare()

  const el = document.createElement('us-pricing-compare') as PricingCompareElement
  const apply = () => {
    el.title = 'Compare plans'
    el.plans = comparePlans
    el.rows = compareRows
  }
  apply()


  root.append(el)
}
