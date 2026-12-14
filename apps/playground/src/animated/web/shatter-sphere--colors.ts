// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineShatterSphere, type ShatterSphereElement } from '@registry-pro/web/shatter-sphere'

export function mount(root: HTMLElement) {
  defineShatterSphere()

  const el = document.createElement('us-shatter-sphere') as ShatterSphereElement
  el.innerHTML = "<strong class=\"pro-label\">Break it</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
