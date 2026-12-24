// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineItem, type ItemElement } from '@registry/web/item'

export function mount(root: HTMLElement) {
  defineItem()

  const el = document.createElement('us-item') as ItemElement
  el.innerHTML = "<span>Tromsø, Norway · 24 photos</span><img slot=\"media\" class=\"item-demo-avatar\" alt=\"\" src=\"https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=132&amp;h=132&amp;q=75\" /><span slot=\"title\">Northern lights</span><button slot=\"actions\" data-slot=\"button\" data-variant=\"outline\" type=\"button\">View</button>"
  const apply = () => {
    el.variant = 'outline'
  }
  apply()


  root.append(el)
}
