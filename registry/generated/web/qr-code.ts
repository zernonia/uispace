// Generated from registry/qr-code/qr-code.spec.mjs: edit the spec, then run `pnpm generate`.
// Any text or link as a scannable QR code, crisp at any size and in the theme colour; it ripples in on change.
// <us-qr-code>: set `value`, `level`, `label` as properties, listen for  (the event's detail).
import { createQrCode, type QrLevel } from '@uispace/core/qr-code'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class QrCodeElement extends HTMLElement {

  #given?: Node[]
  #controller = createQrCode({
    value: undefined as unknown as string,
    level: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void

  #value: string = undefined as unknown as string
  get value(): string { return this.#value }
  set value(value: string) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #level?: QrLevel
  get level(): QrLevel | undefined { return this.#level }
  set level(value: QrLevel | undefined) {
    this.#level = value
    this.#controller.setLevel(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "qr-code")
    n0.setAttribute('role', "img")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "qr-code-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'qr-code', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineQrCode(tag = 'us-qr-code') {
  if (!customElements.get(tag)) customElements.define(tag, QrCodeElement)
}
