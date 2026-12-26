// Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
// <us-signature-pad>: set  as properties, listen for "change" (the event's detail).
import { createSignaturePad } from '@uispace/core/signature-pad'
import { attr, toggle } from '@uispace/web/render'

export class SignaturePadElement extends HTMLElement {

  #controller = createSignaturePad({

    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "signature-pad")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "signature-pad-surface")
    n1.setAttribute('role', "img")
    const n2 = document.createElement('canvas')
    n2.setAttribute('data-slot', "signature-pad-canvas")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "signature-pad-hint")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createTextNode("Sign here")
      n4.append(n5)
      return { nodes: [n4], update: () => {
      } }
    }, undefined)
    n0.append(n3)
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "signature-pad-line")
    n6.setAttribute('aria-hidden', "true")
    n0.append(n6)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "signature-pad-actions")
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('data-slot', "signature-pad-undo")
    n8.addEventListener('click', () => controller.undo())
    const n9 = document.createTextNode("Undo")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "signature-pad-clear")
    n10.addEventListener('click', () => controller.clear())
    const n11 = document.createTextNode("Clear")
    n10.append(n11)
    n7.append(n10)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-empty-pad', state.empty ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.empty ? 'Signature, empty' : 'Signature')
      n3show(Boolean(state.empty))
      n8.toggleAttribute('disabled', Boolean(state.empty))
      n10.toggleAttribute('disabled', Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'signature-pad', controller: controller, agent: {'actions':{'undo':'Take back the last stroke.','clear':'Clear the signature.','toDataURL':'Read the signature as a PNG data URL.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSignaturePad(tag = 'us-signature-pad') {
  if (!customElements.get(tag)) customElements.define(tag, SignaturePadElement)
}
