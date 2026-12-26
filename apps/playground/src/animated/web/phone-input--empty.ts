// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhoneInput, type PhoneInputElement } from '@registry/web/phone-input'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  definePhoneInput()
  let phone = ''
  const el = document.createElement('us-phone-input') as PhoneInputElement
  const apply = () => {
    el.value = phone
    el.country = 'FR'
    el.preferred = ['MY', 'SG', 'GB', 'US']
    el.label = 'Mobile number'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    phone = e.value
    apply()
    log(root, `${e.value || "Empty"}${e.valid ? ", valid" : ""}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<b>Reservation phone</b><i data-demo-here></i><span class=\"scene-hint\">We only call if we’re running late.</span>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
