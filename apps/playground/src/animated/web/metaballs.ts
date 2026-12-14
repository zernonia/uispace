// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMetaballs, type MetaballsElement } from '@registry-pro/web/metaballs'

export function mount(root: HTMLElement) {
  defineMetaballs()

  const el = document.createElement('us-metaballs') as MetaballsElement
  el.innerHTML = "<strong class=\"pro-label\">Move through me</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
