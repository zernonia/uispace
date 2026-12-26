// Generated from registry/pin-list/pin-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.
// <us-pin-list>: set `items` as properties, listen for "pinchange" (the event's detail).
import { createPinList, type PinItem } from '@uispace/core/pin-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PinListElement extends HTMLElement {

  #controller = createPinList({
    items: [] as PinItem[],
    onPinChange: (detail) => this.dispatchEvent(new CustomEvent('pinchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: PinItem[] = [] as PinItem[]
  get items(): PinItem[] { return this.#items }
  set items(value: PinItem[]) {
    this.#items = value
    this.#controller.setItems(value)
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
    n0.setAttribute('data-slot', "pin-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('p')
      n2.setAttribute('data-slot', "pin-list-heading")
      const n3 = document.createTextNode("Pinned")
      n2.append(n3)
      return { nodes: [n2], update: () => {
      } }
    }, undefined)
    n0.append(n1)
    const n4 = document.createElement('ul')
    n4.setAttribute('data-slot', "pin-list-group")
    n4.setAttribute('data-group', "pinned")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (item: any) => item.id, (item: any) => {
      const n6 = document.createElement('li')
      n6.setAttribute('data-slot', "pin-list-item")
      n6.setAttribute('data-pinned', "")
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "pin-list-text")
      const n8 = document.createElement('b')
      const n9 = document.createTextNode('')
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createElement('small')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n7.append(n10)
      n6.append(n7)
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      n12.setAttribute('data-slot', "pin-list-pin")
      n12.setAttribute('aria-pressed', "true")
      n12.addEventListener('click', () => controller.toggle(item.id))
      n6.append(n12)
      const update = (next: any) => {
        item = next
        attr(n6, 'data-id', item.id)
        n9.data = text(item.title)
        n11.data = text(item.meta ?? '')
        attr(n12, 'aria-label', 'Unpin ' + item.title)
      }
      update(item)
      return { node: n6, update }
    })
    n4.append(n5)
    n0.append(n4)
    const n13 = document.createElement('p')
    n13.setAttribute('data-slot', "pin-list-heading")
    const n14 = document.createTextNode("All")
    n13.append(n14)
    n0.append(n13)
    const n15 = document.createElement('ul')
    n15.setAttribute('data-slot', "pin-list-group")
    n15.setAttribute('data-group', "rest")
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (item: any) => item.id, (item: any) => {
      const n17 = document.createElement('li')
      n17.setAttribute('data-slot', "pin-list-item")
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "pin-list-text")
      const n19 = document.createElement('b')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('small')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      n17.append(n18)
      const n23 = document.createElement('button')
      n23.setAttribute('type', "button")
      n23.setAttribute('data-slot', "pin-list-pin")
      n23.setAttribute('aria-pressed', "false")
      n23.addEventListener('click', () => controller.toggle(item.id))
      n17.append(n23)
      const update = (next: any) => {
        item = next
        attr(n17, 'data-id', item.id)
        n20.data = text(item.title)
        n22.data = text(item.meta ?? '')
        attr(n23, 'aria-label', 'Pin ' + item.title)
      }
      update(item)
      return { node: n17, update }
    })
    n15.append(n16)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.pinned.length))
      n5list(state.pinned)
      n16list(state.rest)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pin-list', controller: controller, agent: {'actions':{'toggle':'Pin or unpin an item: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePinList(tag = 'us-pin-list') {
  if (!customElements.get(tag)) customElements.define(tag, PinListElement)
}
