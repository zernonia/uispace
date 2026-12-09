// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLanterns, type LanternsElement } from '@registry-pro/web/lanterns'

export function mount(root: HTMLElement) {
  defineLanterns()

  const el = document.createElement('uv-lanterns') as LanternsElement
  el.innerHTML = "<strong class=\"pro-label\">Release a lantern</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()

  root.append(el)
}
