// Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// A gallery: covers to flick through, with the one in front described below.
// <us-gallery-coverflow>: set `heading`, `subheading`, `items` as properties, listen for "change" (the event's detail).
import { createGalleryCoverflow, type GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
import { attr, text, toggle } from '@uispace/web/render'
import { defineCoverflow } from './coverflow'

export class GalleryCoverflowElement extends HTMLElement {

  #controller = createGalleryCoverflow({
    heading: undefined,
    subheading: undefined,
    items: [] as GalleryItem[],
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #items: GalleryItem[] = [] as GalleryItem[]
  get items(): GalleryItem[] { return this.#items }
  set items(value: GalleryItem[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineCoverflow()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "gallery-coverflow")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('us-coverflow') as any
    n7.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.at($event.index) })
    n0.append(n7)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "gallery-coverflow-caption")
    n8.setAttribute('aria-live', "polite")
    const n9 = document.createElement('small')
    const n10 = document.createTextNode('')
    n9.append(n10)
    const n11 = document.createTextNode(" · ")
    n9.append(n11)
    const n12 = document.createTextNode('')
    n9.append(n12)
    n8.append(n9)
    const n13 = document.createElement('h3')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n8.append(n13)
    const n15 = document.createElement('p')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n8.append(n15)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n7.items !== (state.items)) n7.items = state.items
      n10.data = text(state.counter)
      n12.data = text(state.meta)
      n14.data = text(state.title)
      n16.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'gallery-coverflow', controller: controller, agent: {'actions':{'at':'Bring a cover to the front by its index.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineGalleryCoverflow(tag = 'us-gallery-coverflow') {
  if (!customElements.get(tag)) customElements.define(tag, GalleryCoverflowElement)
}
