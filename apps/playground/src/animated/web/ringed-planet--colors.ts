// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRingedPlanet, type RingedPlanetElement } from '@registry-pro/web/ringed-planet'

export function mount(root: HTMLElement) {
  defineRingedPlanet()

  const el = document.createElement('us-ringed-planet') as RingedPlanetElement
  el.innerHTML = "<strong class=\"pro-label\">Tilt the rings</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
