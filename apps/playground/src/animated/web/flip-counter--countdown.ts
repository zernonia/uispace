// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlipCounter, type FlipCounterElement } from '@registry/web/flip-counter'
import { newYear } from '../items'

export function mount(root: HTMLElement) {
  defineFlipCounter()
  let raised = 18460
  const el = document.createElement('us-flip-counter') as FlipCounterElement
  const apply = () => {
    el.label = 'Until the new year'
    el.to = newYear
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-flips"
  scene.innerHTML = "<span class=\"scene-who\"><b>Until the new year</b><small>By this device’s clock</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
