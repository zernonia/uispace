// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGlassBlob, type GlassBlobElement } from '@registry-pro/web/glass-blob'

export function mount(root: HTMLElement) {
  defineGlassBlob()

  const el = document.createElement('us-glass-blob') as GlassBlobElement
  el.innerHTML = "<strong class=\"pro-label\">Hover, then hold</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
