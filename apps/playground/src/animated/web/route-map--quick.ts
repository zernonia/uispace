// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRouteMap, type RouteMapElement } from '@registry/web/route-map'
import { log } from '../../components/web/log'
import { deliveryRoutes, deliveryStops } from '../items'

export function mount(root: HTMLElement) {
  defineRouteMap()

  const el = document.createElement('us-route-map') as RouteMapElement
  const apply = () => {
    el.routes = deliveryRoutes
    el.stops = deliveryStops
    el.playback = 5
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Route ${e.id}`)
  })
  el.addEventListener('arrive', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Arrived')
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
