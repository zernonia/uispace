// Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
// <us-spotlight>: set `items` as properties, listen for  (the event's detail).
import { createSpotlight, type SpotlightItem } from '@uispace/core/spotlight'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class SpotlightElement extends HTMLElement {

  #controller = createSpotlight({
    items: [] as SpotlightItem[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: SpotlightItem[] = [] as SpotlightItem[]
  get items(): SpotlightItem[] { return this.#items }
  set items(value: SpotlightItem[]) {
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
    n0.setAttribute('data-slot', "spotlight")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (item: any) => item.id, (item: any) => {
      const n2 = document.createElement('article')
      n2.setAttribute('data-slot', "spotlight-card")
      const n3 = document.createElement('h3')
      n3.setAttribute('data-slot', "spotlight-title")
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('p')
        n6.setAttribute('data-slot', "spotlight-body")
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text(item.body)
        } }
      }, undefined)
      n2.append(n5)
      const update = (next: any) => {
        item = next
        n4.data = text(item.title)
        n5show(Boolean(item.body))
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'spotlight', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSpotlight(tag = 'us-spotlight') {
  if (!customElements.get(tag)) customElements.define(tag, SpotlightElement)
}
