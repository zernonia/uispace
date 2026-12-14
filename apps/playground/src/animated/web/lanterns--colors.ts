// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLanterns, type LanternsElement } from '@registry/web/lanterns'

export function mount(root: HTMLElement) {
  defineLanterns()

  const el = document.createElement('us-lanterns') as LanternsElement
  el.innerHTML = "<strong class=\"scene-label\">Release a lantern</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
