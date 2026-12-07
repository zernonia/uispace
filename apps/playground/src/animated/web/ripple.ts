// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRipple, type RippleElement } from '@registry/web/ripple'

export function mount(root: HTMLElement) {
  defineRipple()

  const el = document.createElement('uv-ripple') as RippleElement
  el.innerHTML = "<button type=\"button\" data-slot=\"button\" data-variant=\"solid\">Press and hold</button>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
