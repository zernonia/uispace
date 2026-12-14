// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineVinylPlayer, type VinylPlayerElement } from '@registry-pro/web/vinyl-player'

export function mount(root: HTMLElement) {
  defineVinylPlayer()

  const el = document.createElement('us-vinyl-player') as VinylPlayerElement
  el.innerHTML = "<strong class=\"pro-label\">Drop the needle</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
