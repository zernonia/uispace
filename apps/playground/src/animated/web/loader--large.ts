// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLoader, type LoaderElement } from '@registry/web/loader'
import { LOADER_CYCLE } from '../items'

export function mount(root: HTMLElement) {
  defineLoader()
  let variant = 'bounce-dots'
  const el = document.createElement('us-loader') as LoaderElement
  const apply = () => {
    el.variant = variant
    el.size = 'lg'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next style"
  b0.addEventListener('click', () => {
    variant = LOADER_CYCLE[(LOADER_CYCLE.indexOf(variant) + 1) % LOADER_CYCLE.length]
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-loaders scene-cycle"
  scene.innerHTML = "<span class=\"scene-who\"><b>Generating your report</b><small>Usually under a minute</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
