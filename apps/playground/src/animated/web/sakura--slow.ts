// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSakura, type SakuraElement } from '@registry-pro/web/sakura'

export function mount(root: HTMLElement) {
  defineSakura()

  const el = document.createElement('uv-sakura') as SakuraElement
  el.innerHTML = "<strong class=\"pro-label\">Make a breeze</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()

  root.append(el)
}
