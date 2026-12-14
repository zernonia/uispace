// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePlasmaBall, type PlasmaBallElement } from '@registry-pro/web/plasma-ball'

export function mount(root: HTMLElement) {
  definePlasmaBall()

  const el = document.createElement('us-plasma-ball') as PlasmaBallElement
  el.innerHTML = "<strong class=\"pro-label\">Touch the glass</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
