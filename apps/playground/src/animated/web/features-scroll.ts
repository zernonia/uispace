// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesScroll, type FeaturesScrollElement } from '@registry/web/features-scroll'
import { scrollFeatures } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesScroll()

  const el = document.createElement('us-features-scroll') as FeaturesScrollElement
  const apply = () => {
    el.heading = 'From sketch to shipped in one afternoon'
    el.subheading = 'Scroll through how a component goes from an idea to six frameworks.'
    el.items = scrollFeatures
  }
  apply()


  root.append(el)
}
