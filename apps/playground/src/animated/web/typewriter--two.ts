// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTypewriter, type TypewriterElement } from '@registry/web/typewriter'
import { phrases } from '../items'

export function mount(root: HTMLElement) {
  defineTypewriter()

  const el = document.createElement('us-typewriter') as TypewriterElement
  const apply = () => {
    el.words = ['Design it.', 'Ship it.']
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-hero"
  scene.innerHTML = "<small class=\"scene-eyebrow\">Write it once</small><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
