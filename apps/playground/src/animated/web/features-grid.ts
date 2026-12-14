// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesGrid, type FeaturesGridElement } from '@registry/web/features-grid'
import { featureList } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesGrid()

  const el = document.createElement('us-features-grid') as FeaturesGridElement
  const apply = () => {
    el.title = 'Everything moves the way it should'
    el.subtitle = 'Springs, gestures and physics, shared across every framework.'
    el.items = featureList
  }
  apply()


  root.append(el)
}
