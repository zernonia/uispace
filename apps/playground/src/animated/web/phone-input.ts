// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePhoneInput, type PhoneInputElement } from '@registry/web/phone-input'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  definePhoneInput()
  let phone = '+60123456789'
  const el = document.createElement('us-phone-input') as PhoneInputElement
  const apply = () => {
    el.value = phone
    el.country = 'MY'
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
  scene.innerHTML = "<b>Mobile number</b><i data-demo-here></i><span class=\"scene-hint\">Try pasting +44 7700 900123: the country follows.</span>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
