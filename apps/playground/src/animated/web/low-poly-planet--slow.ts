// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLowPolyPlanet, type LowPolyPlanetElement } from '@registry-pro/web/low-poly-planet'

export function mount(root: HTMLElement) {
  defineLowPolyPlanet()

  const el = document.createElement('us-low-poly-planet') as LowPolyPlanetElement
  el.innerHTML = "<strong class=\"pro-label\">Turn the world</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
