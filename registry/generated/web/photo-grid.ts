// Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.
// <us-photo-grid>: set `heading`, `subheading`, `cover`, `coverAlt`, `photos`, `story` as properties, listen for "open" (the event's detail).
import { createPhotoGrid, type LightboxItem } from '@uispace/core/blocks/photo-grid'
import { attr, text, toggle } from '@uispace/web/render'
import { defineImageZoom } from './image-zoom'
import { defineLightbox } from './lightbox'

export class PhotoGridElement extends HTMLElement {

  #controller = createPhotoGrid({
    heading: undefined,
    subheading: undefined,
    cover: undefined as unknown as string,
    coverAlt: undefined,
    photos: [] as LightboxItem[],
    story: undefined,
    onOpen: (detail) => this.dispatchEvent(new CustomEvent('open', { detail })),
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

  #cover: string = undefined as unknown as string
  get cover(): string { return this.#cover }
  set cover(value: string) {
    this.#cover = value
    this.#controller.setCover(value)
  }

  #coverAlt?: string
  get coverAlt(): string | undefined { return this.#coverAlt }
  set coverAlt(value: string | undefined) {
    this.#coverAlt = value
    this.#controller.setCoverAlt(value)
  }

  #photos: LightboxItem[] = [] as LightboxItem[]
  get photos(): LightboxItem[] { return this.#photos }
  set photos(value: LightboxItem[]) {
    this.#photos = value
    this.#controller.setPhotos(value)
  }

  #story?: string
  get story(): string | undefined { return this.#story }
  set story(value: string | undefined) {
    this.#story = value
    this.#controller.setStory(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineImageZoom()
    defineLightbox()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "photo-grid")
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
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "photo-grid-grid")
    const n8 = document.createElement('figure')
    n8.setAttribute('data-slot', "photo-grid-cover")
    const n9 = document.createElement('us-image-zoom') as any
    n8.append(n9)
    const n10 = document.createElement('figcaption')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n8.append(n10)
    n7.append(n8)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "photo-grid-rest")
    const n13 = document.createElement('us-lightbox') as any
    n13.addEventListener('openchange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.open($event.item, $event.open) })
    n12.append(n13)
    const n14 = document.createElement('p')
    n14.setAttribute('data-slot', "block-note")
    n14.setAttribute('aria-live', "polite")
    const n15 = document.createTextNode('')
    n14.append(n15)
    n12.append(n14)
    n7.append(n12)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.src !== (state.cover)) n9.src = state.cover
      if (n9.alt !== (state.coverAlt)) n9.alt = state.coverAlt
      n11.data = text(state.story)
      if (n13.items !== (state.photos)) n13.items = state.photos
      n15.data = text(state.viewing)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-grid', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePhotoGrid(tag = 'us-photo-grid') {
  if (!customElements.get(tag)) customElements.define(tag, PhotoGridElement)
}
