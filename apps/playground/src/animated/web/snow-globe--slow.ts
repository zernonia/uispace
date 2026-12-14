// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSnowGlobe, type SnowGlobeElement } from '@registry-pro/web/snow-globe'

export function mount(root: HTMLElement) {
  defineSnowGlobe()

  const el = document.createElement('us-snow-globe') as SnowGlobeElement
  el.innerHTML = "<strong class=\"pro-label\">Shake it</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
