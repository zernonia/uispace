// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMasonry, type MasonryElement } from '@registry/web/masonry'
import { log } from '../../components/web/log'
import { tripWall, shuffled, wallOf, wallStart, wallMore } from '../items'

export function mount(root: HTMLElement) {
  defineMasonry()
  let seen = wallStart
  const el = document.createElement('us-masonry') as MasonryElement
  const apply = () => {
    el.items = seen
    el.columnWidth = 140
    el.gap = 10
    el.label = 'Photographs'
  }
  apply()

  el.addEventListener('endreached', (event) => {
    const e = (event as CustomEvent).detail
    seen = wallMore(seen)
    apply()
    log(root, `${e.count} photos, and more coming`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-scroll scene-wall"
  scene.tabIndex = 0
  scene.setAttribute('role', 'region')
  scene.setAttribute('aria-label', 'Scroll here')
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
