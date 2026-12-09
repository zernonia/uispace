// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineConstellation, type ConstellationElement } from '@registry-pro/web/constellation'

export function mount(root: HTMLElement) {
  defineConstellation()

  const el = document.createElement('uv-constellation') as ConstellationElement
  el.innerHTML = "<strong class=\"pro-label\">Connect the stars</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
