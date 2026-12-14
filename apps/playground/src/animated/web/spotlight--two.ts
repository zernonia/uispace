// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSpotlight, type SpotlightElement } from '@registry/web/spotlight'
import { features } from '../items'

export function mount(root: HTMLElement) {
  defineSpotlight()

  const el = document.createElement('us-spotlight') as SpotlightElement
  const apply = () => {
    el.items = features.slice(0, 2)
  }
  apply()


  root.append(el)
}
