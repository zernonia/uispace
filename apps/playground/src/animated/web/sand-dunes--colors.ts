// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSandDunes, type SandDunesElement } from '@registry-pro/web/sand-dunes'

export function mount(root: HTMLElement) {
  defineSandDunes()

  const el = document.createElement('uv-sand-dunes') as SandDunesElement
  el.innerHTML = "<strong class=\"pro-label\">Cross the dunes</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
