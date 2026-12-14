// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNeonRings, type NeonRingsElement } from '@registry-pro/web/neon-rings'

export function mount(root: HTMLElement) {
  defineNeonRings()

  const el = document.createElement('us-neon-rings') as NeonRingsElement
  el.innerHTML = "<strong class=\"pro-label\">Send a pulse</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
