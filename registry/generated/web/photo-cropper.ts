// Generated from registry/photo-cropper/photo-cropper.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop an image after react-easy-crop: drag the image under a fixed frame, zoom with the wheel, a pinch or the slider, turn it in quarter turns, pick an aspect, and get the crop in pixels.
// <us-photo-cropper>: set `image`, `alt`, `aspect`, `aspects`, `shape`, `maxZoom` as properties, listen for "cropchange" (the event's detail).
import { createPhotoCropper, type CropAspect } from '@uispace/core/photo-cropper'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PhotoCropperElement extends HTMLElement {

  #controller = createPhotoCropper({
    image: undefined as unknown as string,
    alt: undefined,
    aspect: undefined,
    aspects: undefined,
    shape: undefined,
    maxZoom: undefined,
    onCropChange: (detail) => this.dispatchEvent(new CustomEvent('cropchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #image: string = undefined as unknown as string
  get image(): string { return this.#image }
  set image(value: string) {
    this.#image = value
    this.#controller.setImage(value)
  }

  #alt?: string
  get alt(): string | undefined { return this.#alt }
  set alt(value: string | undefined) {
    this.#alt = value
    this.#controller.setAlt(value)
  }

  #aspect?: number
  get aspect(): number | undefined { return this.#aspect }
  set aspect(value: number | undefined) {
    this.#aspect = value
    this.#controller.setAspect(value)
  }

  #aspects?: CropAspect[]
  get aspects(): CropAspect[] | undefined { return this.#aspects }
  set aspects(value: CropAspect[] | undefined) {
    this.#aspects = value
    this.#controller.setAspects(value)
  }

  #shape?: 'rect' | 'round'
  get shape(): 'rect' | 'round' | undefined { return this.#shape }
  set shape(value: 'rect' | 'round' | undefined) {
    this.#shape = value
    this.#controller.setShape(value)
  }

  #maxZoom?: number
  get maxZoom(): number | undefined { return this.#maxZoom }
  set maxZoom(value: number | undefined) {
    this.#maxZoom = value
    this.#controller.setMaxZoom(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "photo-cropper")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "photo-cropper-stage")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-roledescription', "image cropper")
    n1.setAttribute('aria-label', "Drag to move the image, arrow keys to nudge it, + and − to zoom, R to rotate")
    const n2 = document.createElement('img')
    n2.setAttribute('data-slot', "photo-cropper-image")
    n2.setAttribute('decoding', "async")
    n2.setAttribute('draggable', "false")
    n1.append(n2)
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "photo-cropper-frame")
    n3.setAttribute('aria-hidden', "true")
    const n4 = document.createElement('i')
    n3.append(n4)
    const n5 = document.createElement('i')
    n3.append(n5)
    const n6 = document.createElement('i')
    n3.append(n6)
    const n7 = document.createElement('i')
    n3.append(n7)
    n1.append(n3)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "photo-cropper-size")
      n9.setAttribute('aria-live', "polite")
      const n10 = document.createTextNode('')
      n9.append(n10)
      return { nodes: [n9], update: () => {
        n10.data = text(state.size)
      } }
    }, undefined)
    n1.append(n8)
    n0.append(n1)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "photo-cropper-bar")
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "photo-cropper-aspects")
      n13.setAttribute('role', "radiogroup")
      n13.setAttribute('aria-label', "Aspect")
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (a: any) => a.id, (a: any) => {
        const n15 = document.createElement('button')
        n15.setAttribute('type', "button")
        n15.setAttribute('role', "radio")
        n15.setAttribute('data-slot', "photo-cropper-aspect")
        n15.addEventListener('click', () => controller.setAspect(a.value))
        const n16 = document.createTextNode('')
        n15.append(n16)
        const update = (next: any) => {
          a = next
          attr(n15, 'aria-checked', a.on ? 'true' : 'false')
          n16.data = text(a.label)
        }
        update(a)
        return { node: n15, update }
      })
      n13.append(n14)
      return { nodes: [n13], update: () => {
        n14list(state.aspects)
      } }
    }, undefined)
    n11.append(n12)
    const n17 = document.createElement('label')
    n17.setAttribute('data-slot', "photo-cropper-zoom-field")
    const n18 = document.createElement('span')
    const n19 = document.createTextNode('')
    n18.append(n19)
    n17.append(n18)
    const n20 = document.createElement('input')
    n20.setAttribute('type', "range")
    n20.setAttribute('data-slot', "photo-cropper-zoom")
    n20.setAttribute('step', "0.01")
    n20.setAttribute('aria-label', "Zoom")
    n17.append(n20)
    const n21 = document.createElement('output')
    const n22 = document.createTextNode('')
    n21.append(n22)
    n17.append(n21)
    n11.append(n17)
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('data-slot', "photo-cropper-button")
    n23.setAttribute('aria-label', "Rotate left")
    n23.setAttribute('title', "Rotate left")
    n23.addEventListener('click', () => controller.rotate(-90))
    const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n24.setAttribute('viewBox', "0 0 24 24")
    n24.setAttribute('aria-hidden', "true")
    n24.setAttribute('data-icon', "")
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n25.setAttribute('d', "M3 12a9 9 0 1 0 3-6.7L3 8")
    n24.append(n25)
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n26.setAttribute('d', "M3 3v5h5")
    n24.append(n26)
    n23.append(n24)
    n11.append(n23)
    const n27 = document.createElement('button')
    n27.setAttribute('type', "button")
    n27.setAttribute('data-slot', "photo-cropper-button")
    n27.setAttribute('aria-label', "Rotate right")
    n27.setAttribute('title', "Rotate right")
    n27.addEventListener('click', () => controller.rotate(90))
    const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n28.setAttribute('viewBox', "0 0 24 24")
    n28.setAttribute('aria-hidden', "true")
    n28.setAttribute('data-icon', "")
    const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n29.setAttribute('d', "M21 12a9 9 0 1 1-3-6.7L21 8")
    n28.append(n29)
    const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n30.setAttribute('d', "M21 3v5h-5")
    n28.append(n30)
    n27.append(n28)
    n11.append(n27)
    const n31 = document.createElement('button')
    n31.setAttribute('type', "button")
    n31.setAttribute('data-slot', "photo-cropper-button")
    n31.setAttribute('aria-label', "Reset")
    n31.setAttribute('title', "Reset")
    n31.addEventListener('click', () => controller.reset())
    const n32 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n32.setAttribute('viewBox', "0 0 24 24")
    n32.setAttribute('aria-hidden', "true")
    n32.setAttribute('data-icon', "")
    const n33 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n33.setAttribute('d', "M3 12a9 9 0 0 1 15-6.7L21 8")
    n32.append(n33)
    const n34 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n34.setAttribute('d', "M21 3v5h-5")
    n32.append(n34)
    const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n35.setAttribute('d', "M21 12a9 9 0 0 1-15 6.7L3 16")
    n32.append(n35)
    const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n36.setAttribute('d', "M3 21v-5h5")
    n32.append(n36)
    n31.append(n32)
    n11.append(n31)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-moving', state.moving ? '' : undefined)
      attr(n0, 'data-round', state.round ? '' : undefined)
      attr(n0, 'data-ready', state.ready ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1.style.setProperty('--fw', text(state.frame.w))
      n1.style.setProperty('--fh', text(state.frame.h))
      attr(n2, 'src', state.image)
      attr(n2, 'alt', state.alt)
      n2.style.setProperty('--w', text(state.media.w))
      n2.style.setProperty('--h', text(state.media.h))
      n2.style.setProperty('--x', text(state.media.x))
      n2.style.setProperty('--y', text(state.media.y))
      n2.style.setProperty('--zoom', text(state.media.zoom))
      n2.style.setProperty('--scale', text(state.media.scale))
      n2.style.setProperty('--rotate', text(state.media.rotate))
      n8show(Boolean(state.size))
      n12show(Boolean(state.aspects.length))
      n19.data = text('Zoom')
      attr(n20, 'min', state.zoomMin)
      attr(n20, 'max', state.zoomMax)
      n22.data = text(state.zoomText)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-cropper', controller: controller, agent: {'actions':{'rotate':'Turn the image a quarter turn; pass degrees in multiples of 90 for more, or -90 to turn back.','reset':'Go back to the whole image, unturned.','getCrop':'Read the crop as it is.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePhotoCropper(tag = 'us-photo-cropper') {
  if (!customElements.get(tag)) customElements.define(tag, PhotoCropperElement)
}
