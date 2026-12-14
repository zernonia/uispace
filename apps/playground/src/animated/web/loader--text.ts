// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLoader, type LoaderElement } from '@registry/web/loader'
import { LOADER_CYCLE } from '../items'

export function mount(root: HTMLElement) {
  defineLoader()
  let variant = 'text-shimmer'
  const el = document.createElement('us-loader') as LoaderElement
  const apply = () => {
    el.variant = variant
    el.text = 'Thinking it through'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-loaders scene-cycle"
  scene.innerHTML = "<span class=\"scene-who\"><b>Generating your report</b><small>Usually under a minute</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
