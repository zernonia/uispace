// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTopography, type TopographyElement } from '@registry-pro/web/topography'

export function mount(root: HTMLElement) {
  defineTopography()

  const el = document.createElement('uv-topography') as TopographyElement
  el.innerHTML = "<strong class=\"pro-label\">Raise a hill</strong>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
