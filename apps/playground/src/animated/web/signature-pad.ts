// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSignaturePad, type SignaturePadElement } from '@registry/web/signature-pad'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineSignaturePad()

  const el = document.createElement('us-signature-pad') as SignaturePadElement
  const apply = () => {
    // no props
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, e.empty ? 'Cleared' : 'Signed')
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-doc"
  scene.innerHTML = "<p class=\"scene-text\"><b>Freelance agreement</b> I accept the scope, the fee of $4,800 and the dates above.</p><i data-demo-here></i><p class=\"scene-hint\">Sign with a mouse, a finger or a pen</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
