// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlames, type FlamesElement } from '@registry-pro/web/flames'

export function mount(root: HTMLElement) {
  defineFlames()

  const el = document.createElement('us-flames') as FlamesElement
  el.innerHTML = "<strong class=\"pro-label\">Hold to stoke</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
