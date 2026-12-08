// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineConfetti, type ConfettiElement } from '@registry/web/confetti'

export function mount(root: HTMLElement) {
  defineConfetti()

  const el = document.createElement('uv-confetti') as ConfettiElement
  el.innerHTML = "<button type=\"button\" data-slot=\"button\" data-variant=\"solid\">Celebrate</button>"
  const apply = () => {
    el.colors = ['#f43f5e', '#f59e0b', '#22c55e']
  }
  apply()

  root.append(el)
}
