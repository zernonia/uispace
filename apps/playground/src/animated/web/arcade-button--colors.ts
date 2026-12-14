// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineArcadeButton, type ArcadeButtonElement } from '@registry-pro/web/arcade-button'

export function mount(root: HTMLElement) {
  defineArcadeButton()

  const el = document.createElement('us-arcade-button') as ArcadeButtonElement
  el.innerHTML = "<strong class=\"pro-label\">Insert coin</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
