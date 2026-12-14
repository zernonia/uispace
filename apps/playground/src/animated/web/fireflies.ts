// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFireflies, type FirefliesElement } from '@registry/web/fireflies'

export function mount(root: HTMLElement) {
  defineFireflies()

  const el = document.createElement('us-fireflies') as FirefliesElement
  el.innerHTML = "<strong class=\"scene-label\">Gather them</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
