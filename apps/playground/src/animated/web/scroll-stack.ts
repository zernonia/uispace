// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineScrollStack, type ScrollStackElement } from '@registry/web/scroll-stack'
import { stackCards } from '../items'

export function mount(root: HTMLElement) {
  defineScrollStack()

  const el = document.createElement('us-scroll-stack') as ScrollStackElement
  const apply = () => {
    el.items = stackCards
    el.label = 'A day in Kyoto'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-scroll"
  scene.tabIndex = 0
  scene.setAttribute('role', 'region')
  scene.setAttribute('aria-label', 'Scroll here')
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
