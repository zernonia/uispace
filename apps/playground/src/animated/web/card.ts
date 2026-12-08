// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCard, type CardElement } from '@registry/web/card'

export function mount(root: HTMLElement) {
  defineCard()

  const el = document.createElement('uv-card') as CardElement
  el.innerHTML = "<p class=\"card-demo\">One purchase, lifetime updates, and new scenes as they ship.</p><span slot=\"title\">Upgrade to Pro</span><span slot=\"description\">50 WebGL scenes, every framework.</span><span slot=\"action\" data-slot=\"badge\" data-variant=\"solid\">$99</span><button slot=\"footer\" data-slot=\"button\" type=\"button\">Get Pro</button>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
