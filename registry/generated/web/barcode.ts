// Generated from registry/barcode/barcode.spec.mjs: edit the spec, then run `pnpm generate`.
// Barcodes that scan: Code 128, EAN-13, UPC-A and Code 39 as crisp SVG, with the check digit worked out for you. The bars grow in when the value changes.
// <us-barcode>: set `value`, `format`, `showText`, `label` as properties, listen for  (the event's detail).
import { createBarcode, type BarcodeFormat } from '@uispace/core/barcode'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BarcodeElement extends HTMLElement {

  #controller = createBarcode({
    value: undefined as unknown as string,
    format: undefined,
    showText: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value: string = undefined as unknown as string
  get value(): string { return this.#value }
  set value(value: string) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #format?: BarcodeFormat
  get format(): BarcodeFormat | undefined { return this.#format }
  set format(value: BarcodeFormat | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
  }

  #showText?: boolean
  get showText(): boolean | undefined { return this.#showText }
  set showText(value: boolean | undefined) {
    this.#showText = value
    this.#controller.setShowText(value)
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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "barcode")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n2.setAttribute('data-slot', "barcode-bars")
      n2.setAttribute('preserveAspectRatio', "none")
      n2.setAttribute('role', "img")
      const n3 = document.createComment('each')
      const n3list = keyed(n3, (b: any) => b.id, (b: any) => {
        const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
        n4.setAttribute('y', "0")
        n4.setAttribute('height', "60")
        const update = (next: any) => {
          b = next
          attr(n4, 'x', b.x)
          attr(n4, 'width', b.w)
          n4.style.setProperty('--d', text(b.d))
        }
        update(b)
        return { node: n4, update }
      })
      n2.append(n3)
      return { nodes: [n2], update: () => {
        attr(n2, 'viewBox', state.box)
        attr(n2, 'aria-label', state.label)
        n2.style.setProperty('--w', text(state.width))
        n3list(state.bars)
      } }
    }, () => {
      const n5 = document.createElement('p')
      n5.setAttribute('data-slot', "barcode-error")
      n5.setAttribute('role', "alert")
      const n6 = document.createTextNode('')
      n5.append(n6)
      return { nodes: [n5], update: () => {
        n6.data = text(state.label)
      } }
    })
    n0.append(n1)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('figcaption')
      n8.setAttribute('data-slot', "barcode-text")
      n8.setAttribute('aria-hidden', "true")
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.text)
      } }
    }, undefined)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-invalid', state.ok ? undefined : '')
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.ok))
      n7show(Boolean(state.text))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'barcode', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBarcode(tag = 'us-barcode') {
  if (!customElements.get(tag)) customElements.define(tag, BarcodeElement)
}
