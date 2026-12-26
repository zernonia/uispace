// Generated from registry/features-grid/features-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A grid of feature cards with icons; a soft light follows the pointer across them, lighting each border as it passes.
// <us-features-grid>: set `title`, `subtitle`, `items` as properties, listen for  (the event's detail).
import { createFeaturesGrid, type Feature } from '@uispace/core/blocks/features-grid'
import { attr, keyed, text } from '@uispace/web/render'

export class FeaturesGridElement extends HTMLElement {

  #controller = createFeaturesGrid({
    title: undefined as unknown as string,
    subtitle: undefined,
    items: [] as Feature[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: Feature[] = [] as Feature[]
  get items(): Feature[] { return this.#items }
  set items(value: Feature[]) {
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
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "features-grid")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ul')
    n6.setAttribute('data-slot', "features-grid-list")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (f: any) => f.id, (f: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "features-grid-card")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "features-grid-icon")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('h3')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n8.append(n11)
      const n13 = document.createElement('p')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n8.append(n13)
      const update = (next: any) => {
        f = next
        n8.style.setProperty('--i', text(f.index))
        n10.data = text(f.icon)
        n12.data = text(f.title)
        n14.data = text(f.text)
      }
      update(f)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n7list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'features-grid', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFeaturesGrid(tag = 'us-features-grid') {
  if (!customElements.get(tag)) customElements.define(tag, FeaturesGridElement)
}
