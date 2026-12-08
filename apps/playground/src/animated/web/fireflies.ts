// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFireflies, type FirefliesElement } from '@registry-pro/web/fireflies'

export function mount(root: HTMLElement) {
  defineFireflies()

  const el = document.createElement('uv-fireflies') as FirefliesElement
  el.innerHTML = "<strong class=\"pro-label\">Gather them</strong>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
