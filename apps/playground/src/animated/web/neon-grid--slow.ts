// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNeonGrid, type NeonGridElement } from '@registry-pro/web/neon-grid'

export function mount(root: HTMLElement) {
  defineNeonGrid()

  const el = document.createElement('uv-neon-grid') as NeonGridElement
  el.innerHTML = "<strong class=\"pro-label\">Click the floor</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()

  root.append(el)
}
