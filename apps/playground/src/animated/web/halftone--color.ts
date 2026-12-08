// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHalftone, type HalftoneElement } from '@registry-pro/web/halftone'

export function mount(root: HTMLElement) {
  defineHalftone()

  const el = document.createElement('uv-halftone') as HalftoneElement
  el.innerHTML = "<strong class=\"pro-label\">Halftone</strong>"
  const apply = () => {
    el.color = '#f472b6'
  }
  apply()

  root.append(el)
}
