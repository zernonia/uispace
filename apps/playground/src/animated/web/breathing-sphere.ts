// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBreathingSphere, type BreathingSphereElement } from '@registry-pro/web/breathing-sphere'

export function mount(root: HTMLElement) {
  defineBreathingSphere()

  const el = document.createElement('us-breathing-sphere') as BreathingSphereElement
  el.innerHTML = "<strong class=\"pro-label\">Hover to reach</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
