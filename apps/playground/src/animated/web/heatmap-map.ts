// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeatmapMap, type HeatmapMapElement } from '@registry/web/heatmap-map'
import { log } from '../../components/web/log'
import { quakes, magnitude } from '../items'

export function mount(root: HTMLElement) {
  defineHeatmapMap()

  const el = document.createElement('us-heatmap-map') as HeatmapMapElement
  const apply = () => {
    el.points = quakes
    el.label = 'Earthquakes'
    el.format = magnitude
    el.globe = true
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Opened ${e.id}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-map scene-tiles"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
