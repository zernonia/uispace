// Generated from registry/spinner/spinner.spec.mjs: edit the spec, then run `pnpm generate`.
// A loading indicator, announced to screen readers by its label.
// <us-spinner>: set `size`, `label` as properties, listen for  (the event's detail).
import { createSpinner } from '@uispace/core/spinner'
import { attr, text } from '@uispace/web/render'

export class SpinnerElement extends HTMLElement {

  #controller = createSpinner({
    size: undefined,
    label: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #size?: 'sm' | 'md' | 'lg'
  get size(): 'sm' | 'md' | 'lg' | undefined { return this.#size }
  set size(value: 'sm' | 'md' | 'lg' | undefined) {
    this.#size = value
    this.#controller.setSize(value)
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
    const n0 = document.createElement('span')
    n0.setAttribute('role', "status")
    n0.setAttribute('data-slot', "spinner")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "spinner-ring")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "spinner-label")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-size', state.size ?? 'md')
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.label ?? 'Loading…')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'spinner', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSpinner(tag = 'us-spinner') {
  if (!customElements.get(tag)) customElements.define(tag, SpinnerElement)
}
