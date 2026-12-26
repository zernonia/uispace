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
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (item: any) => item.id, (item: any) => {
      const n2 = document.createElement('article')
      n2.setAttribute('data-slot', "spotlight-card")
      const n3 = document.createComment('if')
      const n3show = toggle(n3, () => {
        const n4 = document.createElement('span')
        n4.setAttribute('data-slot', "spotlight-icon")
        n4.setAttribute('aria-hidden', "true")
        const n5 = document.createTextNode('')
        n4.append(n5)
        return { nodes: [n4], update: () => {
          attr(n4, 'data-hue', item.hue === undefined ? undefined : '')
          n4.style.setProperty('--hue', text(item.hue ?? 0))
          n5.data = text(item.icon ?? '')
        } }
      }, undefined)
      n2.append(n3)
      const n6 = document.createElement('h3')
      n6.setAttribute('data-slot', "spotlight-title")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n2.append(n6)
      const n8 = document.createComment('if')
      const n8show = toggle(n8, () => {
        const n9 = document.createElement('p')
        n9.setAttribute('data-slot', "spotlight-body")
        const n10 = document.createTextNode('')
        n9.append(n10)
        return { nodes: [n9], update: () => {
          n10.data = text(item.body)
        } }
      }, undefined)
      n2.append(n8)
      const update = (next: any) => {
        item = next
        n3show(Boolean(item.icon))
        n7.data = text(item.title)
        n8show(Boolean(item.body))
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
