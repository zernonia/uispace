// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCard, type CardElement } from '@registry/web/card'

export function mount(root: HTMLElement) {
  defineCard()

  const el = document.createElement('us-card') as CardElement
  el.innerHTML = "<div class=\"card-demo\"><img class=\"card-demo-photo\" alt=\"\" src=\"https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=360&amp;q=75\" /><span>On the edge of a quiet fjord, with a sauna and a rowing boat.</span></div><span slot=\"title\">Cabin in Lofoten</span><span slot=\"description\">Two nights, 11 to 13 March</span><span slot=\"action\" data-slot=\"badge\" >★ 4.9</span><button slot=\"footer\" data-slot=\"button\" data-variant=\"solid\" type=\"button\">Reserve for $240</button>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
