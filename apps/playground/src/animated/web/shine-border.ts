// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineShineBorder, type ShineBorderElement } from '@registry/web/shine-border'

export function mount(root: HTMLElement) {
  defineShineBorder()

  const el = document.createElement('us-shine-border') as ShineBorderElement
  el.innerHTML = "<div class=\"shine-demo\"><strong>Team, yearly</strong><span>$240 a year. Every framework.</span></div>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
