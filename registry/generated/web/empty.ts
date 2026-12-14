// Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
// The state shown when there is nothing yet: an icon, a title, a line and actions.
// <us-empty>: set  as properties, listen for  (the event's detail); children fill slot="icon", slot="title", the content, slot="actions".
import { createEmpty } from '@uispace/core/empty'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class EmptyElement extends HTMLElement {

  #given?: Node[]
  #controller = createEmpty({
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
    n0.setAttribute('data-slot', "empty")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "empty-media")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'icon')
    const n2render = n2given.length ? () => n2given : undefined
    const n2fallback = n2render ? undefined : (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "empty-title")
    const n4 = document.createElement('span')
    n4.style.display = 'contents'
    const n4given = slotted(given, 'title')
    const n4render = n4given.length ? () => n4given : undefined
    const n4fallback = n4render ? undefined : (() => {

      n4.append()
      return () => {
      }
    })()
    if (n4render) n4.append(...[n4render()].flat())
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "empty-description")
    const n6 = document.createElement('span')
    n6.style.display = 'contents'
    const n6given = slotted(given, 'default')
    const n6render = n6given.length ? () => n6given : undefined
    const n6fallback = n6render ? undefined : (() => {

      n6.append()
      return () => {
      }
    })()
    if (n6render) n6.append(...[n6render()].flat())
    n5.append(n6)
    n0.append(n5)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "empty-actions")
    const n8 = document.createElement('span')
    n8.style.display = 'contents'
    const n8given = slotted(given, 'actions')
    const n8render = n8given.length ? () => n8given : undefined
    const n8fallback = n8render ? undefined : (() => {

      n8.append()
      return () => {
      }
    })()
    if (n8render) n8.append(...[n8render()].flat())
    n7.append(n8)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'empty', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineEmpty(tag = 'us-empty') {
  if (!customElements.get(tag)) customElements.define(tag, EmptyElement)
}
