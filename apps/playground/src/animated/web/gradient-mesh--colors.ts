// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGradientMesh, type GradientMeshElement } from '@registry-pro/web/gradient-mesh'

export function mount(root: HTMLElement) {
  defineGradientMesh()

  const el = document.createElement('uv-gradient-mesh') as GradientMeshElement
  el.innerHTML = "<strong class=\"pro-label\">Move around</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
