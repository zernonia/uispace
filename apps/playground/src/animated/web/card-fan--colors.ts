// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCardFan, type CardFanElement } from '@registry-pro/web/card-fan'

export function mount(root: HTMLElement) {
  defineCardFan()

  const el = document.createElement('us-card-fan') as CardFanElement
  el.innerHTML = "<strong class=\"pro-label\">Pick a card</strong>"
  const apply = () => {
    el.colors = ['#22d3ee', '#a78bfa', '#f472b6']
  }
  apply()


  root.append(el)
}
