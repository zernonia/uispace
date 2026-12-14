// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineFlowCanvas, type FlowCanvasElement } from '@registry/web/flow-canvas'
import { flowNodes, flowEdges } from '../items'

export function mount(root: HTMLElement) {
  defineFlowCanvas()

  const el = document.createElement('us-flow-canvas') as FlowCanvasElement
  const apply = () => {
    el.nodes = flowNodes
    el.edges = flowEdges
    el.fitView = true
    el.minimap = true
    el.controls = true
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-flow"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
