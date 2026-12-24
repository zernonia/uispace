// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineQrCode, type QrCodeElement } from '@registry/web/qr-code'

export function mount(root: HTMLElement) {
  defineQrCode()
  let value = 'https://uispace.dev'
  const el = document.createElement('us-qr-code') as QrCodeElement
  const apply = () => {
    el.value = value
    el.label = 'Scan to open the docs'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Change link"
  b0.addEventListener('click', () => {
    value = value.endsWith('/components/') ? 'https://uispace.dev' : 'https://uispace.dev/components/'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-ring"
  scene.innerHTML = "<span class=\"scene-who\"><b>☕ Café Lua</b><small>Scan to see the menu</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
