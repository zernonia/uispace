// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTransformBox, type TransformBoxElement } from '@registry/web/transform-box'
import { boardItems } from '../items'

export function mount(root: HTMLElement) {
  defineTransformBox()

  const el = document.createElement('uv-transform-box') as TransformBoxElement
  const apply = () => {
    el.items = boardItems
  }
  apply()

  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-canvas"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
