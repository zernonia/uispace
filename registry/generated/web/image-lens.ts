// Generated from registry/image-lens/image-lens.spec.mjs: edit the spec, then run `pnpm generate`.
// A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.
// <us-image-lens>: set `src`, `alt`, `large`, `zoom`, `size` as properties, listen for "zoomchange" (the event's detail).
import { createImageLens } from '@uispace/core/image-lens'
import { attr, text } from '@uispace/web/render'

export class ImageLensElement extends HTMLElement {

  #controller = createImageLens({
    src: undefined as unknown as string,
    alt: undefined as unknown as string,
    large: undefined,
    zoom: undefined,
    size: undefined,
    onZoomChange: (detail) => this.dispatchEvent(new CustomEvent('zoomchange', { detail })),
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

  #alt: string = undefined as unknown as string
  get alt(): string { return this.#alt }
  set alt(value: string) {
    this.#alt = value
    this.#controller.setAlt(value)
  }

  #large?: string
  get large(): string | undefined { return this.#large }
  set large(value: string | undefined) {
    this.#large = value
    this.#controller.setLarge(value)
  }

  #zoom?: number
  get zoom(): number | undefined { return this.#zoom }
  set zoom(value: number | undefined) {
    this.#zoom = value
    this.#controller.setZoom(value)
  }

  #size?: number
  get size(): number | undefined { return this.#size }
  set size(value: number | undefined) {
    this.#size = value
    this.#controller.setSize(value)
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
    n0.setAttribute('data-slot', "image-lens")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('img')
    n1.setAttribute('data-slot', "image-lens-picture")
    n1.setAttribute('draggable', "false")
    n1.setAttribute('decoding', "async")
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "image-lens-clip")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "image-lens-glass")
    const n4 = document.createElement('img')
    n4.setAttribute('alt', "")
    n4.setAttribute('draggable', "false")
    n4.setAttribute('decoding', "async")
    n3.append(n4)
    n2.append(n3)
    n0.append(n2)
    const n5 = document.createElement('output')
    n5.setAttribute('data-slot', "image-lens-zoom")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createTextNode('')
    n5.append(n6)
    const n7 = document.createTextNode("×")
    n5.append(n7)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.hint)
      attr(n0, 'data-on', state.on ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'src', state.src)
      attr(n1, 'alt', state.alt)
      attr(n4, 'src', state.large)
      n6.data = text(state.zoom)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-lens', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineImageLens(tag = 'us-image-lens') {
  if (!customElements.get(tag)) customElements.define(tag, ImageLensElement)
}
