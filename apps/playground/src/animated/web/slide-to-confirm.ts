// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSlideToConfirm, type SlideToConfirmElement } from '@registry/web/slide-to-confirm'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineSlideToConfirm()

  const el = document.createElement('us-slide-to-confirm') as SlideToConfirmElement
  const apply = () => {
    el.label = 'Slide to pay'
    el.doneLabel = 'Paid. See you on board'
  }
  apply()

  el.addEventListener('confirm', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Paid €38.00`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-pay"
  scene.innerHTML = "<span class=\"scene-who\"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class=\"scene-sum\">€38.00</strong><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
