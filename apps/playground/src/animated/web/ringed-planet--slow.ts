// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRingedPlanet, type RingedPlanetElement } from '@registry-pro/web/ringed-planet'

export function mount(root: HTMLElement) {
  defineRingedPlanet()

  const el = document.createElement('us-ringed-planet') as RingedPlanetElement
  el.innerHTML = "<strong class=\"pro-label\">Tilt the rings</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
