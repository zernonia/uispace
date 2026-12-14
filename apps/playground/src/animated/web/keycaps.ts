// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKeycaps, type KeycapsElement } from '@registry-pro/web/keycaps'

export function mount(root: HTMLElement) {
  defineKeycaps()

  const el = document.createElement('us-keycaps') as KeycapsElement
  el.innerHTML = "<strong class=\"pro-label\">Type something</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
