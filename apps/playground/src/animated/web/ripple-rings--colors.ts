// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRippleRings, type RippleRingsElement } from '@registry-pro/web/ripple-rings'

export function mount(root: HTMLElement) {
  defineRippleRings()

  const el = document.createElement('uv-ripple-rings') as RippleRingsElement
  el.innerHTML = "<strong class=\"pro-label\">Click the water</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
