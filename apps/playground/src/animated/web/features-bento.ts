// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFeaturesBento, type FeaturesBentoElement } from '@registry/web/features-bento'
import { bentoTiles } from '../items'

export function mount(root: HTMLElement) {
  defineFeaturesBento()

  const el = document.createElement('us-features-bento') as FeaturesBentoElement
  const apply = () => {
    el.title = 'Built for the details'
    el.subtitle = 'The parts of a UI kit you usually have to write yourself.'
    el.items = bentoTiles
  }
  apply()


  root.append(el)
}
