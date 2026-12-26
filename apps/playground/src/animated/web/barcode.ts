// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarcode, type BarcodeElement } from '@registry/web/barcode'

export function mount(root: HTMLElement) {
  defineBarcode()
  let code = 'NW-8841-2207-LIS'
  const el = document.createElement('us-barcode') as BarcodeElement
  const apply = () => {
    el.value = code
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Next parcel"
  b0.addEventListener('click', () => {
    code = code === 'NW-8841-2207-LIS' ? 'NW-8841-2208-OPO' : 'NW-8841-2207-LIS'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-parcel"
  scene.innerHTML = "<div class=\"scene-parcel-head\"><b>Northwind Freight</b><span>2-day</span></div><div class=\"scene-parcel-to\"><small>Ship to</small><b>Ines Carvalho</b><span>Rua da Rosa 114, 1200-389 Lisbon</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
