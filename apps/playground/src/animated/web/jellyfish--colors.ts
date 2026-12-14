// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineJellyfish, type JellyfishElement } from '@registry-pro/web/jellyfish'

export function mount(root: HTMLElement) {
  defineJellyfish()

  const el = document.createElement('us-jellyfish') as JellyfishElement
  el.innerHTML = "<strong class=\"pro-label\">Follow the glow</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
