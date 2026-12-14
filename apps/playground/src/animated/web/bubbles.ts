// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBubbles, type BubblesElement } from '@registry/web/bubbles'

export function mount(root: HTMLElement) {
  defineBubbles()

  const el = document.createElement('us-bubbles') as BubblesElement
  el.innerHTML = "<strong class=\"scene-label\">Pop a bubble</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
