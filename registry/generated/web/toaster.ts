// Generated from registry/toaster/toaster.spec.mjs: edit the spec, then run `pnpm generate`.
// Stacked toasts: older ones tuck behind the newest, hovering fans them out and pauses their timers, and each swipes away sideways. Call toast({ title }) from anywhere.
// <us-toaster>: set `store` as properties, listen for  (the event's detail).
import { createToaster, type ToastStore } from '@uispace/core/toaster'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ToasterElement extends HTMLElement {

  #controller = createToaster({
    store: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #store?: ToastStore
  get store(): ToastStore | undefined { return this.#store }
  set store(value: ToastStore | undefined) {
    this.#store = value
    this.#controller.setStore(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "toaster")
    n0.setAttribute('aria-label', "Notifications")
    n0.setAttribute('aria-live', "polite")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (item: any) => item.id, (item: any) => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "toaster-toast")
      n2.setAttribute('role', "status")
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "toaster-toast-title")
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('div')
        n6.setAttribute('data-slot', "toaster-toast-description")
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text(item.description)
        } }
      }, undefined)
      n2.append(n5)
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('data-slot', "toaster-toast-close")
      n8.setAttribute('aria-label', "Dismiss")
      n8.addEventListener('click', () => controller.dismiss(item.id))
      const n9 = document.createTextNode("×")
      n8.append(n9)
      n2.append(n8)
      const update = (next: any) => {
        item = next
        attr(n2, 'data-toast-id', item.id)
        attr(n2, 'data-leaving', item.leaving ? '' : undefined)
        n4.data = text(item.title)
        n5show(Boolean(item.description))
      }
      update(item)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-expanded', state.expanded ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.toasts)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'toaster', controller: controller, agent: {'actions':{'dismiss':'Dismiss a toast: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineToaster(tag = 'us-toaster') {
  if (!customElements.get(tag)) customElements.define(tag, ToasterElement)
}
