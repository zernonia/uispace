// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGlassCubes, type GlassCubesElement } from '@registry-pro/web/glass-cubes'

export function mount(root: HTMLElement) {
  defineGlassCubes()

  const el = document.createElement('us-glass-cubes') as GlassCubesElement
  el.innerHTML = "<strong class=\"pro-label\">Scatter the glass</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
