// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineQrCode, type QrCodeElement } from '@registry/web/qr-code'

export function mount(root: HTMLElement) {
  defineQrCode()
  let value = 'https://uiverse.zernonia.workers.dev'
  const el = document.createElement('uv-qr-code') as QrCodeElement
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
    value = value.endsWith('/components/') ? 'https://uiverse.zernonia.workers.dev' : 'https://uiverse.zernonia.workers.dev/components/'
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
