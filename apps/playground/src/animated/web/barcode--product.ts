// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarcode, type BarcodeElement } from '@registry/web/barcode'

export function mount(root: HTMLElement) {
  defineBarcode()
  let code = '400638133393'
  const el = document.createElement('us-barcode') as BarcodeElement
  const apply = () => {
    el.value = code
    el.format = 'ean13'
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-ring"
  scene.innerHTML = "<span class=\"scene-who\"><b>Stabilo point 88</b><small>Fineliner, 0.4 mm</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
