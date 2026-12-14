// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesShowcase, type FeaturesShowcaseElement } from '@registry/web/features-showcase'
import { ledgerShowcase } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesShowcase()

  const el = document.createElement('us-features-showcase') as FeaturesShowcaseElement
  const apply = () => {
    el.eyebrow = 'Inside Tally'
    el.title = 'Everything between “sent” and “paid”'
    el.subtitle = 'Four screens you will actually use. The rest of the app stays out of the way.'
    el.items = ledgerShowcase
  }
  apply()


  root.append(el)
}
