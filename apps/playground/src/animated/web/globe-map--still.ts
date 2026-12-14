// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGlobeMap, type GlobeMapElement } from '@registry/web/globe-map'
import { log } from '../../components/web/log'
import { worldAtlas, offices, officeLinks, wholeNumber } from '../items'

export function mount(root: HTMLElement) {
  defineGlobeMap()

  const el = document.createElement('us-globe-map') as GlobeMapElement
  const apply = () => {
    el.geo = worldAtlas
    el.markers = offices
    el.arcs = officeLinks
    el.format = wholeNumber
    el.still = true
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Facing ${e.id}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-map scene-globe-map"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
