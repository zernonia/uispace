// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBubbles, type BubblesElement } from '@registry-pro/web/bubbles'

export function mount(root: HTMLElement) {
  defineBubbles()

  const el = document.createElement('uv-bubbles') as BubblesElement
  el.innerHTML = "<strong class=\"pro-label\">Pop a bubble</strong>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
