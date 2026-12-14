// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineItem, type ItemElement } from '@registry/web/item'

export function mount(root: HTMLElement) {
  defineItem()

  const el = document.createElement('us-item') as ItemElement
  el.innerHTML = "<span>WebGL · updated 2 hours ago</span><span slot=\"media\" class=\"item-demo-avatar\">AU</span><span slot=\"title\">Aurora</span><button slot=\"actions\" data-slot=\"button\" data-variant=\"outline\" type=\"button\">Open</button>"
  const apply = () => {
    el.variant = 'outline'
  }
  apply()


  root.append(el)
}
