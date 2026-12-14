// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGradientMesh, type GradientMeshElement } from '@registry/web/gradient-mesh'

export function mount(root: HTMLElement) {
  defineGradientMesh()

  const el = document.createElement('us-gradient-mesh') as GradientMeshElement
  el.innerHTML = "<strong class=\"scene-label\">Move around</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
