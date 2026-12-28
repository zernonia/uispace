// Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
// Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.
// <us-image-zoom>: set `src`, `alt`, `zoom` as properties, listen for  (the event's detail).
import { createImageZoom } from '@uispace/core/image-zoom'
import { attr, text, toggle } from '@uispace/web/render'

export class ImageZoomElement extends HTMLElement {

  #controller = createImageZoom({
    src: undefined as unknown as string,
    alt: undefined,
    zoom: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #src: string = undefined as unknown as string
  get src(): string { return this.#src }
  set src(value: string) {
    this.#src = value
    this.#controller.setSrc(value)
  }

  #alt?: string
  get alt(): string | undefined { return this.#alt }
  set alt(value: string | undefined) {
    this.#alt = value
    this.#controller.setAlt(value)
  }

  #zoom?: number
  get zoom(): number | undefined { return this.#zoom }
  set zoom(value: number | undefined) {
    this.#zoom = value
    this.#controller.setZoom(value)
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
    n0.setAttribute('data-slot', "image-zoom")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('img')
    n1.setAttribute('data-slot', "image-zoom-image")
    n1.setAttribute('draggable', "false")
    n0.append(n1)
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "image-zoom-lens")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "image-zoom-level")
      const n5 = document.createTextNode('')
      n4.append(n5)
      const n6 = document.createTextNode("×")
      n4.append(n6)
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n5.data = text(state.zoom)
      } }
    }, undefined)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-active', state.active ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'src', state.src)
      attr(n1, 'alt', state.alt)
      n2show(Boolean(state.active))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-zoom', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineImageZoom(tag = 'us-image-zoom') {
  if (!customElements.get(tag)) customElements.define(tag, ImageZoomElement)
}
