// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGalaxy, type GalaxyElement } from '@registry/web/galaxy'

export function mount(root: HTMLElement) {
  defineGalaxy()

  const el = document.createElement('us-galaxy') as GalaxyElement
  el.innerHTML = "<strong class=\"scene-label\">Tilt the disc</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
