// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSketchCanvas, type SketchCanvasElement } from '@registry/web/sketch-canvas'
import { sketchDoodle } from '../items'

export function mount(root: HTMLElement) {
  defineSketchCanvas()

  const el = document.createElement('uv-sketch-canvas') as SketchCanvasElement
  const apply = () => {
    el.strokes = sketchDoodle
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
