// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarcode, type BarcodeElement } from '@registry/web/barcode'

export function mount(root: HTMLElement) {
  defineBarcode()
  let code = 'STAFF 2071'
  const el = document.createElement('us-barcode') as BarcodeElement
  const apply = () => {
    el.value = code
    el.format = 'code39'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-ring"
  scene.innerHTML = "<span class=\"scene-who\"><b>Kenji Mori</b><small>Workshop, building C</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
