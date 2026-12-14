// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTopography, type TopographyElement } from '@registry/web/topography'

export function mount(root: HTMLElement) {
  defineTopography()

  const el = document.createElement('us-topography') as TopographyElement
  el.innerHTML = "<strong class=\"scene-label\">Raise a hill</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
