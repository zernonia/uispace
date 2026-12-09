// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineConstellation, type ConstellationElement } from '@registry-pro/web/constellation'

export function mount(root: HTMLElement) {
  defineConstellation()

  const el = document.createElement('uv-constellation') as ConstellationElement
  el.innerHTML = "<strong class=\"pro-label\">Connect the stars</strong>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
