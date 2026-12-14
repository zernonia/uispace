// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDiceRoll, type DiceRollElement } from '@registry-pro/web/dice-roll'

export function mount(root: HTMLElement) {
  defineDiceRoll()

  const el = document.createElement('us-dice-roll') as DiceRollElement
  el.innerHTML = "<strong class=\"pro-label\">Roll the dice</strong>"
  const apply = () => {
    el.speed = 0.3
  }
  apply()


  root.append(el)
}
