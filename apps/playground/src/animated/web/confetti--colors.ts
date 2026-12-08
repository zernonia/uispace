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

  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-success"
  scene.innerHTML = "<span class=\"scene-check\">✓</span><span class=\"scene-who\"><b>Payment received</b><small>$99 · uiverse Pro, lifetime</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
