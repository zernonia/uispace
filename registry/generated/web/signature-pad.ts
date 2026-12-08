// Generated from registry/signature-pad/signature-pad.spec.mjs: edit the spec, then run `pnpm generate`.
// Sign with a mouse, pen or finger: smoothed strokes that thin with speed and follow pen pressure; undo and clear.
// <uv-signature-pad>: set  as properties, listen for "change" (the event's detail).
import { createSignaturePad } from '@uiverse/core/signature-pad'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class SignaturePadElement extends HTMLElement {

  #given?: Node[]
  #controller = createSignaturePad({

    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "signature-pad")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "signature-pad-canvas")
    n1.setAttribute('role', "img")
    n1.setAttribute('aria-label', "Signature")
    n0.append(n1)
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "signature-pad-hint")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createTextNode("Sign here")
      n3.append(n4)
      return { nodes: [n3], update: () => {
      } }
    }, undefined)
    n0.append(n2)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "signature-pad-line")
    n5.setAttribute('aria-hidden', "true")
    n0.append(n5)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "signature-pad-actions")
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('data-slot', "signature-pad-undo")
    n7.addEventListener('click', () => controller.undo())
    const n8 = document.createTextNode("Undo")
    n7.append(n8)
    n6.append(n7)
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.setAttribute('data-slot', "signature-pad-clear")
    n9.addEventListener('click', () => controller.clear())
    const n10 = document.createTextNode("Clear")
    n9.append(n10)
    n6.append(n9)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-empty-pad', state.empty ? '' : undefined)
      n2show(Boolean(state.empty))
      n7.toggleAttribute('disabled', Boolean(state.empty))
      n9.toggleAttribute('disabled', Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineSignaturePad(tag = 'uv-signature-pad') {
  if (!customElements.get(tag)) customElements.define(tag, SignaturePadElement)
}
