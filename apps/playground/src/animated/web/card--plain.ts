// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCard, type CardElement } from '@registry/web/card'

export function mount(root: HTMLElement) {
  defineCard()

  const el = document.createElement('us-card') as CardElement
  el.innerHTML = "<p class=\"card-demo\">12 new subscribers, 3 cancellations.</p><span slot=\"title\">Weekly report</span><span slot=\"description\">Sent every Monday</span>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
