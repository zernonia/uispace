// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCardFan, type CardFanElement } from '@registry-pro/web/card-fan'

export function mount(root: HTMLElement) {
  defineCardFan()

  const el = document.createElement('us-card-fan') as CardFanElement
  el.innerHTML = "<strong class=\"pro-label\">Pick a card</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
