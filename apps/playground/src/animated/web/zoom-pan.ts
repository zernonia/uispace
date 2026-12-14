// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineZoomPan, type ZoomPanElement } from '@registry/web/zoom-pan'

export function mount(root: HTMLElement) {
  defineZoomPan()

  const el = document.createElement('us-zoom-pan') as ZoomPanElement
  el.innerHTML = "<img class=\"zoom-pan-demo\" src=\"https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=2000&q=75\" alt=\"Yasaka pagoda above the rooftops of Kyoto\" width=\"2000\" height=\"1333\" decoding=\"async\" draggable=\"false\" />"
  const apply = () => {
    el.controls = true
    el.maxScale = 6
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-board"
  scene.innerHTML = "<i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
