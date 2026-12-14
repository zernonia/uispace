// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHologramCard, type HologramCardElement } from '@registry-pro/web/hologram-card'

export function mount(root: HTMLElement) {
  defineHologramCard()

  const el = document.createElement('us-hologram-card') as HologramCardElement
  el.innerHTML = "<strong class=\"pro-label\">Tilt the card</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
