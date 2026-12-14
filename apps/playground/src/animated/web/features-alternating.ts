// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesAlternating, type FeaturesAlternatingElement } from '@registry/web/features-alternating'
import { featureRows } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesAlternating()

  const el = document.createElement('us-features-alternating') as FeaturesAlternatingElement
  const apply = () => {
    el.heading = 'Built for the details'
    el.items = featureRows
  }
  apply()


  root.append(el)
}
