// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTileMap, type TileMapElement } from '@registry/web/tile-map'
import { log } from '../../components/web/log'
import { cafes } from '../items'

export function mount(root: HTMLElement) {
  defineTileMap()

  const el = document.createElement('us-tile-map') as TileMapElement
  const apply = () => {
    el.markers = cafes
    el.selected = 'ritual'
    el.zoom = 12.4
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
