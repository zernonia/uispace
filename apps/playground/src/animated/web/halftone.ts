// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHalftone, type HalftoneElement } from '@registry/web/halftone'

export function mount(root: HTMLElement) {
  defineHalftone()

  const el = document.createElement('us-halftone') as HalftoneElement
  el.innerHTML = "<strong class=\"scene-label\">Halftone</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
