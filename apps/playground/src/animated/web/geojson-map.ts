// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGeojsonMap, type GeojsonMapElement } from '@registry/web/geojson-map'
import { log } from '../../components/web/log'
import { deliveryZones, zoneKinds } from '../items'

export function mount(root: HTMLElement) {
  defineGeojsonMap()

  const el = document.createElement('us-geojson-map') as GeojsonMapElement
  const apply = () => {
    el.data = deliveryZones
    el.kinds = zoneKinds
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
