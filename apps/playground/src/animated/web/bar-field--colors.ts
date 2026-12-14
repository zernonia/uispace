// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarField, type BarFieldElement } from '@registry-pro/web/bar-field'

export function mount(root: HTMLElement) {
  defineBarField()

  const el = document.createElement('us-bar-field') as BarFieldElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to jump</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
