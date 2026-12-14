// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineJuliaFractal, type JuliaFractalElement } from '@registry-pro/web/julia-fractal'

export function mount(root: HTMLElement) {
  defineJuliaFractal()

  const el = document.createElement('us-julia-fractal') as JuliaFractalElement
  el.innerHTML = "<strong class=\"pro-label\">Reshape the set</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
