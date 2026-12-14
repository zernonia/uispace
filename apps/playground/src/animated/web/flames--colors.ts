// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlames, type FlamesElement } from '@registry-pro/web/flames'

export function mount(root: HTMLElement) {
  defineFlames()

  const el = document.createElement('us-flames') as FlamesElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to stoke</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
