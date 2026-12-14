// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCaustics, type CausticsElement } from '@registry-pro/web/caustics'

export function mount(root: HTMLElement) {
  defineCaustics()

  const el = document.createElement('us-caustics') as CausticsElement
  el.innerHTML = "<strong class=\"pro-label\">Drag a ripple</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
