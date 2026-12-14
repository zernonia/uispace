// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineOrrery, type OrreryElement } from '@registry-pro/web/orrery'

export function mount(root: HTMLElement) {
  defineOrrery()

  const el = document.createElement('us-orrery') as OrreryElement
  el.innerHTML = "<strong class=\"pro-label\">Wind it up</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
