// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSpinner, type SpinnerElement } from '@registry/web/spinner'

export function mount(root: HTMLElement) {
  defineSpinner()
  let size = 'md'
  const el = document.createElement('us-spinner') as SpinnerElement
  const apply = () => {
    el.size = size
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Size"
  b0.addEventListener('click', () => {
    size = size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-deploy scene-upload"
  scene.innerHTML = "<img class=\"scene-cover\" alt=\"\" src=\"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75\" /><span class=\"scene-who\"><b>Uploading 24 photos</b><small>Kyoto album · 9 left</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
