// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesList, type FeaturesListElement } from '@registry/web/features-list'
import { log } from '../../components/web/log'
import { listFeatures } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesList()

  const el = document.createElement('us-features-list') as FeaturesListElement
  const apply = () => {
    el.heading = 'Everything a component needs, nothing it doesn’t'
    el.subheading = 'Behaviour lives in one core; each framework gets a thin adapter that only mounts and updates.'
    el.eyebrow = 'Under the hood'
    el.items = listFeatures
    el.button = 'Read the architecture'
  }
  apply()

  el.addEventListener('action', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Architecture')
  })
  root.append(el)
}
