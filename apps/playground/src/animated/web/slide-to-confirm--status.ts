// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSlideToConfirm, type SlideToConfirmElement } from '@registry/web/slide-to-confirm'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineSlideToConfirm()
  let now = 'idle'
  const el = document.createElement('us-slide-to-confirm') as SlideToConfirmElement
  const apply = () => {
    el.label = 'Slide to pay'
    el.doneLabel = 'Paid'
    el.status = now
    el.failedLabel = 'Card declined'
  }
  apply()

  el.addEventListener('confirm', (event) => {
    const e = (event as CustomEvent).detail
    now = 'pending'
    apply()
    log(root, `Paid €38.00`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "It went through"
  b0.addEventListener('click', () => {
    now = 'done'
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "It failed"
  b1.addEventListener('click', () => {
    now = 'failed'
    apply()
  })
  row.append(b1)
  const b2 = document.createElement('button')
  b2.type = 'button'
  b2.textContent = "Again"
  b2.addEventListener('click', () => {
    now = 'idle'
    apply()
  })
  row.append(b2)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-pay"
  scene.innerHTML = "<span class=\"scene-who\"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class=\"scene-sum\">€38.00</strong><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
