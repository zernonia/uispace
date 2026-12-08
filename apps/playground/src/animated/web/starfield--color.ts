// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStarfield, type StarfieldElement } from '@registry-pro/web/starfield'

export function mount(root: HTMLElement) {
  defineStarfield()

  const el = document.createElement('uv-starfield') as StarfieldElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to warp</strong>"
  const apply = () => {
    el.color = '#f472b6'
  }
  apply()

  root.append(el)
}
