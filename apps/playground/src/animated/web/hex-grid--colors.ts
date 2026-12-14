// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHexGrid, type HexGridElement } from '@registry-pro/web/hex-grid'

export function mount(root: HTMLElement) {
  defineHexGrid()

  const el = document.createElement('us-hex-grid') as HexGridElement
  el.innerHTML = "<strong class=\"pro-label\">Click a cell</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
