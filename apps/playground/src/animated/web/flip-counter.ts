// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlipCounter, type FlipCounterElement } from '@registry/web/flip-counter'

export function mount(root: HTMLElement) {
  defineFlipCounter()
  let raised = 18460
  const el = document.createElement('us-flip-counter') as FlipCounterElement
  const apply = () => {
    el.value = raised
    el.from = 16900
    el.leading = '€'
    el.label = 'Raised so far'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Give €5"
  b0.addEventListener('click', () => {
    raised = raised + 5
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Give €250"
  b1.addEventListener('click', () => {
    raised = raised + 250
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Start again"
  b2.addEventListener('click', () => {
    raised = 18460
    apply()
  })
  row.append(b2)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-flips"
  scene.innerHTML = "<span class=\"scene-who\"><b>For the new lifeboat</b><small>Raised so far, by 312 people</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
