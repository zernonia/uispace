// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMagnetic, type MagneticElement } from '@registry/web/magnetic'

export function mount(root: HTMLElement) {
  defineMagnetic()

  const el = document.createElement('us-magnetic') as MagneticElement
  el.innerHTML = "<button type=\"button\" data-slot=\"button\" data-variant=\"solid\">Hover near me</button>"
  const apply = () => {
    el.strength = 0.15
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-canvas scene-photo"
  scene.innerHTML = "<p class=\"scene-hint\">Move the pointer close: the button leans toward it</p><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
