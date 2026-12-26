// Generated from registry/item/item.spec.mjs: edit the spec, then run `pnpm generate`.
// A row with media, a title and description, and actions, for lists, settings and results.
// <us-item>: set `variant` as properties, listen for  (the event's detail); children fill slot="media", slot="title", the content, slot="actions".
import { createItem } from '@uispace/core/item'
import { attr, slotted } from '@uispace/web/render'

export class ItemElement extends HTMLElement {

  #given?: Node[]
  #controller = createItem({
    variant: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #variant?: 'default' | 'outline' | 'muted'
  get variant(): 'default' | 'outline' | 'muted' | undefined { return this.#variant }
  set variant(value: 'default' | 'outline' | 'muted' | undefined) {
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
    n0.setAttribute('data-slot', "item")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "item-media")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'media')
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
    n3.setAttribute('data-slot', "item-content")
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "item-title")
    const n5 = document.createElement('span')
    n5.style.display = 'contents'
    const n5given = slotted(given, 'title')
    const n5render = n5given.length ? () => n5given : undefined
    if (!n5render) (() => {

      n5.append()
      return () => {
      }
    })()
    if (n5render) n5.append(...[n5render()].flat())
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "item-description")
    const n7 = document.createElement('span')
    n7.style.display = 'contents'
    const n7given = slotted(given, 'default')
    const n7render = n7given.length ? () => n7given : undefined
    if (!n7render) (() => {

      n7.append()
      return () => {
      }
    })()
    if (n7render) n7.append(...[n7render()].flat())
    n6.append(n7)
    n3.append(n6)
    n0.append(n3)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "item-actions")
    const n9 = document.createElement('span')
    n9.style.display = 'contents'
    const n9given = slotted(given, 'actions')
    const n9render = n9given.length ? () => n9given : undefined
    if (!n9render) (() => {

      n9.append()
      return () => {
      }
    })()
    if (n9render) n9.append(...[n9render()].flat())
    n8.append(n9)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-variant', state.variant ?? 'outline')
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'item', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineItem(tag = 'us-item') {
  if (!customElements.get(tag)) customElements.define(tag, ItemElement)
}
