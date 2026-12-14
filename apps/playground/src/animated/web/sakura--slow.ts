// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSakura, type SakuraElement } from '@registry/web/sakura'

export function mount(root: HTMLElement) {
  defineSakura()

  const el = document.createElement('us-sakura') as SakuraElement
  el.innerHTML = "<strong class=\"scene-label\">Make a breeze</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
