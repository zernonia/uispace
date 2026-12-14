// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCard, type CardElement } from '@registry/web/card'

export function mount(root: HTMLElement) {
  defineCard()

  const el = document.createElement('us-card') as CardElement
  el.innerHTML = "<p class=\"card-demo\">Ten seats, shared libraries and a private Figma kit.</p><span slot=\"title\">Upgrade to Team</span><span slot=\"description\">Shared libraries for everyone, every framework.</span><span slot=\"action\" data-slot=\"badge\" data-variant=\"solid\">$24</span><button slot=\"footer\" data-slot=\"button\" type=\"button\">Upgrade</button>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
