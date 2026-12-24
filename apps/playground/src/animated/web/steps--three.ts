// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSteps, type StepsElement } from '@registry/web/steps'
import { stepsList } from '../items'

export function mount(root: HTMLElement) {
  defineSteps()
  let current = 1
  const el = document.createElement('us-steps') as StepsElement
  const apply = () => {
    el.items = stepsList.slice(0, 3)
    el.current = current
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Back"
  b0.addEventListener('click', () => {
    current = Math.max(0, current - 1)
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Next"
  b1.addEventListener('click', () => {
    current = Math.min(2, current + 1)
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-steps"
  scene.innerHTML = "<span class=\"scene-who\"><b>Set up your account</b><small>About two minutes left</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
