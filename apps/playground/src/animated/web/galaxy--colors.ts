// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGalaxy, type GalaxyElement } from '@registry-pro/web/galaxy'

export function mount(root: HTMLElement) {
  defineGalaxy()

  const el = document.createElement('uv-galaxy') as GalaxyElement
  el.innerHTML = "<strong class=\"pro-label\">Tilt the disc</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
