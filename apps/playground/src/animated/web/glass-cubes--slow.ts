// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGlassCubes, type GlassCubesElement } from '@registry-pro/web/glass-cubes'

export function mount(root: HTMLElement) {
  defineGlassCubes()

  const el = document.createElement('us-glass-cubes') as GlassCubesElement
  el.innerHTML = "<strong class=\"pro-label\">Scatter the glass</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
