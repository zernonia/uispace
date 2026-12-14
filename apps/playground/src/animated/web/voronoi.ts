// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVoronoi, type VoronoiElement } from '@registry-pro/web/voronoi'

export function mount(root: HTMLElement) {
  defineVoronoi()

  const el = document.createElement('us-voronoi') as VoronoiElement
  el.innerHTML = "<strong class=\"pro-label\">Find a cell</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
