// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineShineBorder, type ShineBorderElement } from '@registry/web/shine-border'

export function mount(root: HTMLElement) {
  defineShineBorder()

  const el = document.createElement('uv-shine-border') as ShineBorderElement
  el.innerHTML = "<div class=\"shine-demo\"><strong>Pro, lifetime</strong><span>$99 once. Every framework.</span></div>"
  const apply = () => {
    // no props
  }
  apply()

  root.append(el)
}
