// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesCompare, type FeaturesCompareElement } from '@registry/web/features-compare'
import { compareFeatures } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesCompare()

  const el = document.createElement('us-features-compare') as FeaturesCompareElement
  const apply = () => {
    el.heading = 'Why teams switch'
    el.subheading = 'The same components, minus the glue code.'
    el.us = 'uispace'
    el.them = 'A typical kit'
    el.rows = compareFeatures
  }
  apply()


  root.append(el)
}
