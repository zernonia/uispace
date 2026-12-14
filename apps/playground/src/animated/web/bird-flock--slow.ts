// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBirdFlock, type BirdFlockElement } from '@registry-pro/web/bird-flock'

export function mount(root: HTMLElement) {
  defineBirdFlock()

  const el = document.createElement('us-bird-flock') as BirdFlockElement
  el.innerHTML = "<strong class=\"pro-label\">Lead the flock</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
