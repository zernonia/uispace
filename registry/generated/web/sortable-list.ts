// Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.
// <us-sortable-list>: set `items` as properties, listen for "reorder" (the event's detail).
import { createSortableList, type SortableItem } from '@uispace/core/sortable-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class SortableListElement extends HTMLElement {

  #controller = createSortableList({
    items: [] as SortableItem[],
    onReorder: (detail) => this.dispatchEvent(new CustomEvent('reorder', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: SortableItem[] = [] as SortableItem[]
  get items(): SortableItem[] { return this.#items }
  set items(value: SortableItem[]) {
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
    const n0 = document.createElement('ul')
    n0.setAttribute('data-slot', "sortable-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (item: any) => item.id, (item: any) => {
      const n2 = document.createElement('li')
      n2.setAttribute('data-slot', "sortable-item")
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "sortable-handle")
      n2.append(n3)
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('img')
        n5.setAttribute('data-slot', "sortable-image")
        n5.setAttribute('alt', "")
        n5.setAttribute('draggable', "false")
        n5.setAttribute('decoding', "async")
        return { nodes: [n5], update: () => {
          attr(n5, 'src', item.image ?? '')
        } }
      }, undefined)
      n2.append(n4)
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "sortable-label")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n2.append(n6)
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('span')
        n9.setAttribute('data-slot', "sortable-meta")
        const n10 = document.createTextNode('')
        n9.append(n10)
        return { nodes: [n9], update: () => {
          n10.data = text(item.meta ?? '')
        } }
      }, undefined)
      n2.append(n8)
      const update = (next: any) => {
        item = next
        attr(n2, 'data-id', item.id)
        attr(n3, 'aria-label', 'Move ' + item.label + ' (Alt+Arrow keys)')
        n4show(Boolean(item.image))
        n7.data = text(item.label)
        n8show(Boolean(item.meta))
      }
      update(item)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n1list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sortable-list', controller: controller })
    controller.mount(root, () => {})
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSortableList(tag = 'us-sortable-list') {
  if (!customElements.get(tag)) customElements.define(tag, SortableListElement)
}
