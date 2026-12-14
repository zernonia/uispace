// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrrery, type OrreryElement } from '@registry-pro/web/orrery'

export function mount(root: HTMLElement) {
  defineOrrery()

  const el = document.createElement('us-orrery') as OrreryElement
  el.innerHTML = "<strong class=\"pro-label\">Wind it up</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
