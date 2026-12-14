// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTruchet, type TruchetElement } from '@registry-pro/web/truchet'

export function mount(root: HTMLElement) {
  defineTruchet()

  const el = document.createElement('us-truchet') as TruchetElement
  el.innerHTML = "<strong class=\"pro-label\">Rewire the maze</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
