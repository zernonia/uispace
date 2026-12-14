// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineConstellation, type ConstellationElement } from '@registry/web/constellation'

export function mount(root: HTMLElement) {
  defineConstellation()

  const el = document.createElement('us-constellation') as ConstellationElement
  el.innerHTML = "<strong class=\"scene-label\">Connect the stars</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
