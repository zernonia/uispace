// Generated from registry/alert/alert.spec.mjs: edit the spec, then run `pnpm generate`.
// A callout with an optional icon, a title and a description, in five tones.
// <us-alert>: set `variant` as properties, listen for  (the event's detail); children fill slot="icon", slot="title", the content.
import { createAlert, type AlertVariant } from '@uispace/core/alert'
import { attr, slotted } from '@uispace/web/render'

export class AlertElement extends HTMLElement {

  #given?: Node[]
  #controller = createAlert({
    variant: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #variant?: AlertVariant
  get variant(): AlertVariant | undefined { return this.#variant }
  set variant(value: AlertVariant | undefined) {
    this.#variant = value
    this.#controller.setVariant(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('role', "alert")
    n0.setAttribute('data-slot', "alert")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "alert-icon")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'icon')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "alert-title")
    const n4 = document.createElement('span')
    n4.style.display = 'contents'
    const n4given = slotted(given, 'title')
    const n4render = n4given.length ? () => n4given : undefined
    if (!n4render) (() => {

      n4.append()
      return () => {
      }
    })()
    if (n4render) n4.append(...[n4render()].flat())
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "alert-description")
    const n6 = document.createElement('span')
    n6.style.display = 'contents'
    const n6given = slotted(given, 'default')
    const n6render = n6given.length ? () => n6given : undefined
    if (!n6render) (() => {

      n6.append()
      return () => {
      }
    })()
    if (n6render) n6.append(...[n6render()].flat())
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-variant', state.variant ?? 'default')
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'alert', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAlert(tag = 'us-alert') {
  if (!customElements.get(tag)) customElements.define(tag, AlertElement)
}
