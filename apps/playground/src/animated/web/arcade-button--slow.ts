// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineArcadeButton, type ArcadeButtonElement } from '@registry-pro/web/arcade-button'

export function mount(root: HTMLElement) {
  defineArcadeButton()

  const el = document.createElement('us-arcade-button') as ArcadeButtonElement
  el.innerHTML = "<strong class=\"pro-label\">Insert coin</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
