// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDotField, type DotFieldElement } from '@registry-pro/web/dot-field'

export function mount(root: HTMLElement) {
  defineDotField()

  const el = document.createElement('uv-dot-field') as DotFieldElement
  el.innerHTML = "<strong class=\"pro-label\">Click anywhere</strong>"
  const apply = () => {
    el.color = '#f472b6'
  }
  apply()

  root.append(el)
}
