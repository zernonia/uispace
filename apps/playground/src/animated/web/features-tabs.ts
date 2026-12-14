// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesTabs, type FeaturesTabsElement } from '@registry/web/features-tabs'
import { featureTabs } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesTabs()

  const el = document.createElement('us-features-tabs') as FeaturesTabsElement
  const apply = () => {
    el.title = 'One library, every surface'
    el.subtitle = 'Pick a tab or let it play.'
    el.items = featureTabs
  }
  apply()


  root.append(el)
}
