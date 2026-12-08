// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSilk, type SilkElement } from '@registry-pro/web/silk'

export function mount(root: HTMLElement) {
  defineSilk()

  const el = document.createElement('uv-silk') as SilkElement
  el.innerHTML = "<strong class=\"pro-label\">Touch the fabric</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
