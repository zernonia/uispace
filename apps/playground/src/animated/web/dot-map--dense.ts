// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDotMap, type DotMapElement } from '@registry/web/dot-map'
import { worldLand, liveVisitors, visit, wholeNumber } from '../items'

export function mount(root: HTMLElement) {
  defineDotMap()
  let points = liveVisitors
  const el = document.createElement('us-dot-map') as DotMapElement
  const apply = () => {
    el.geo = worldLand
    el.points = points
    el.label = 'Visitors right now'
    el.format = wholeNumber
    el.spacing = 6
    el.top = 3
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "New visitor"
  b0.addEventListener('click', () => {
    points = visit(points)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-map scene-map-wide"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
