// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLanterns, type LanternsElement } from '@registry-pro/web/lanterns'

export function mount(root: HTMLElement) {
  defineLanterns()

  const el = document.createElement('uv-lanterns') as LanternsElement
  el.innerHTML = "<strong class=\"pro-label\">Release a lantern</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()

  root.append(el)
}
