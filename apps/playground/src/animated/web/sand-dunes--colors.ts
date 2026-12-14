// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSandDunes, type SandDunesElement } from '@registry/web/sand-dunes'

export function mount(root: HTMLElement) {
  defineSandDunes()

  const el = document.createElement('us-sand-dunes') as SandDunesElement
  el.innerHTML = "<strong class=\"scene-label\">Cross the dunes</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
