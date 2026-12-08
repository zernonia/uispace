// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNebula, type NebulaElement } from '@registry-pro/web/nebula'

export function mount(root: HTMLElement) {
  defineNebula()

  const el = document.createElement('uv-nebula') as NebulaElement
  el.innerHTML = "<strong class=\"pro-label\">Hold for a star</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
