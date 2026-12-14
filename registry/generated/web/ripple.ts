// Generated from registry/ripple/ripple.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: each press sends a ripple out from the point you pressed.
// <us-ripple>: set  as properties, listen for  (the event's detail); children fill the content.
import { createRipple } from '@uispace/core/ripple'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class RippleElement extends HTMLElement {

  #given?: Node[]
  #controller = createRipple({
  })
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "ripple")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "ripple-layer")
    n2.setAttribute('aria-hidden', "true")
    n0.append(n2)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'ripple', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineRipple(tag = 'us-ripple') {
  if (!customElements.get(tag)) customElements.define(tag, RippleElement)
}
