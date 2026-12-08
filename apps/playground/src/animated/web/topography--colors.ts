// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTopography, type TopographyElement } from '@registry-pro/web/topography'

export function mount(root: HTMLElement) {
  defineTopography()

  const el = document.createElement('uv-topography') as TopographyElement
  el.innerHTML = "<strong class=\"pro-label\">Raise a hill</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
