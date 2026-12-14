// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineIsometricCity, type IsometricCityElement } from '@registry-pro/web/isometric-city'

export function mount(root: HTMLElement) {
  defineIsometricCity()

  const el = document.createElement('us-isometric-city') as IsometricCityElement
  el.innerHTML = "<strong class=\"pro-label\">Light up the city</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
