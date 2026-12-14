// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGodRays, type GodRaysElement } from '@registry-pro/web/god-rays'

export function mount(root: HTMLElement) {
  defineGodRays()

  const el = document.createElement('us-god-rays') as GodRaysElement
  el.innerHTML = "<strong class=\"pro-label\">Move the light</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
