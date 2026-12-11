// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGridLayout, type GridLayoutElement } from '@registry/web/grid-layout'
import { gridTiles } from '../items'

export function mount(root: HTMLElement) {
  defineGridLayout()

  const el = document.createElement('uv-grid-layout') as GridLayoutElement
  const apply = () => {
    el.items = gridTiles
    el.cols = 6
    el.rowHeight = 76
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
