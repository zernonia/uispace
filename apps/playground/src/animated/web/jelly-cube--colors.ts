// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineJellyCube, type JellyCubeElement } from '@registry-pro/web/jelly-cube'

export function mount(root: HTMLElement) {
  defineJellyCube()

  const el = document.createElement('us-jelly-cube') as JellyCubeElement
  el.innerHTML = "<strong class=\"pro-label\">Poke the jelly</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
