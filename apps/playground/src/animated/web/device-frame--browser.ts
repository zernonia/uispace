// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineDeviceFrame, type DeviceFrameElement } from '@registry/web/device-frame'

export function mount(root: HTMLElement) {
  defineDeviceFrame()
  let device = 'browser'
  const el = document.createElement('us-device-frame') as DeviceFrameElement
  el.innerHTML = "<div class=\"device-demo\"><small>9:41</small><strong>Good morning</strong><span>Kyoto is 14° and clear</span><i class=\"device-demo-photo\"></i><b>Today</b><em>🍵 Tea house, 10:00</em><em>⛩️ Fushimi Inari, 13:30</em><em>🍜 Ramen with Maya</em></div>"
  const apply = () => {
    el.device = device
    el.url = 'acme.app/dashboard'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "iPhone"
  b0.addEventListener('click', () => {
    device = 'iphone'
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Android"
  b1.addEventListener('click', () => {
    device = 'android'
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Browser"
  b2.addEventListener('click', () => {
    device = 'browser'
    apply()
  })
  row.append(b2)
  stack.append(el, row)
  root.append(stack)
}
