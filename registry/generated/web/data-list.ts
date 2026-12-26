// Generated from registry/data-list/data-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Label and value pairs for details panels, with a copy button on values marked copyable.
// <us-data-list>: set `items`, `orientation` as properties, listen for  (the event's detail).
import { createDataList, type DataEntry } from '@uispace/core/data-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DataListElement extends HTMLElement {

  #controller = createDataList({
    items: [] as DataEntry[],
    orientation: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: DataEntry[] = [] as DataEntry[]
  get items(): DataEntry[] { return this.#items }
  set items(value: DataEntry[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #orientation?: 'horizontal' | 'vertical'
  get orientation(): 'horizontal' | 'vertical' | undefined { return this.#orientation }
  set orientation(value: 'horizontal' | 'vertical' | undefined) {
    this.#orientation = value
    this.#controller.setOrientation(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('dl')
    n0.setAttribute('data-slot', "data-list")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (row: any) => row.id, (row: any) => {
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "data-list-item")
      const n3 = document.createElement('dt')
      n3.setAttribute('data-slot', "data-list-label")
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('dd')
      n5.setAttribute('data-slot', "data-list-value")
      const n6 = document.createElement('span')
      const n7 = document.createTextNode('')
      n6.append(n7)
      n5.append(n6)
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('button')
        n9.setAttribute('type', "button")
        n9.setAttribute('data-slot', "data-list-copy")
        n9.addEventListener('click', () => controller.copy(row.id))
        const n10 = document.createElement('span')
        n10.setAttribute('data-slot', "clipboard-icon")
        n10.setAttribute('aria-hidden', "true")
        n9.append(n10)
        return { nodes: [n9], update: () => {
          attr(n9, 'aria-label', row.copied ? 'Copied' : 'Copy ' + row.label)
          attr(n9, 'data-copied', row.copied ? '' : undefined)
        } }
      }, undefined)
      n5.append(n8)
      n2.append(n5)
      const update = (next: any) => {
        row = next
        n4.data = text(row.label)
        attr(n5, 'data-tone', row.tone)
        n7.data = text(row.value)
        n8show(Boolean(row.copyable))
      }
      update(row)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-orientation', state.orientation)
      attr(n0, 'class', (this.className || undefined))
      n1list(state.rows)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'data-list', controller: controller, agent: {'actions':{'copy':'Copy a value: pass the row id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDataList(tag = 'us-data-list') {
  if (!customElements.get(tag)) customElements.define(tag, DataListElement)
}
