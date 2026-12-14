// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineIridescentKnot, type IridescentKnotElement } from '@registry-pro/web/iridescent-knot'

export function mount(root: HTMLElement) {
  defineIridescentKnot()

  const el = document.createElement('us-iridescent-knot') as IridescentKnotElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to spin</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
