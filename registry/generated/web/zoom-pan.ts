// Generated from registry/zoom-pan/zoom-pan.spec.mjs: edit the spec, then run `pnpm generate`.
// Pan and zoom anything, after react-zoom-pan-pinch: wheel, pinch and double-click to zoom, drag and fling to pan with a rubber-band edge, and a small zoom bar.
// <us-zoom-pan>: set `minScale`, `maxScale`, `initialScale`, `step`, `controls`, `free` as properties, listen for "transform" (the event's detail); children fill the content.
import { createZoomPan } from '@uispace/core/zoom-pan'
import { attr, slotted, text, toggle } from '@uispace/web/render'

export class ZoomPanElement extends HTMLElement {

  #given?: Node[]
  #controller = createZoomPan({
    minScale: undefined,
    maxScale: undefined,
    initialScale: undefined,
    step: undefined,
    controls: undefined,
    free: undefined,
    onTransform: (detail) => this.dispatchEvent(new CustomEvent('transform', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #minScale?: number
  get minScale(): number | undefined { return this.#minScale }
  set minScale(value: number | undefined) {
    this.#minScale = value
    this.#controller.setMinScale(value)
  }

  #maxScale?: number
  get maxScale(): number | undefined { return this.#maxScale }
  set maxScale(value: number | undefined) {
    this.#maxScale = value
    this.#controller.setMaxScale(value)
  }

  #initialScale?: number
  get initialScale(): number | undefined { return this.#initialScale }
  set initialScale(value: number | undefined) {
    this.#initialScale = value
    this.#controller.setInitialScale(value)
  }

  #step?: number
  get step(): number | undefined { return this.#step }
  set step(value: number | undefined) {
    this.#step = value
    this.#controller.setStep(value)
  }

  #controls?: boolean
  get controls(): boolean | undefined { return this.#controls }
  set controls(value: boolean | undefined) {
    this.#controls = value
    this.#controller.setControls(value)
  }

  #free?: boolean
  get free(): boolean | undefined { return this.#free }
  set free(value: boolean | undefined) {
    this.#free = value
    this.#controller.setFree(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "zoom-pan")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-roledescription', "zoomable view")
    n0.setAttribute('aria-label', "Drag to pan, wheel or pinch to zoom")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "zoom-pan-content")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "zoom-pan-controls")
      n4.setAttribute('role', "toolbar")
      n4.setAttribute('aria-label', "Zoom")
      const n5 = document.createElement('button')
      n5.setAttribute('type', "button")
      n5.setAttribute('data-slot', "zoom-pan-button")
      n5.setAttribute('aria-label', "Zoom out")
      n5.setAttribute('title', "Zoom out")
      n5.addEventListener('click', () => controller.zoomOut())
      const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n6.setAttribute('viewBox', "0 0 24 24")
      n6.setAttribute('aria-hidden', "true")
      n6.setAttribute('data-icon', "")
      const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n7.setAttribute('d', "M5 12h14")
      n6.append(n7)
      n5.append(n6)
      n4.append(n5)
      const n8 = document.createElement('output')
      n8.setAttribute('data-slot', "zoom-pan-percent")
      n8.setAttribute('aria-live', "polite")
      const n9 = document.createTextNode('')
      n8.append(n9)
      n4.append(n8)
      const n10 = document.createElement('button')
      n10.setAttribute('type', "button")
      n10.setAttribute('data-slot', "zoom-pan-button")
      n10.setAttribute('aria-label', "Zoom in")
      n10.setAttribute('title', "Zoom in")
      n10.addEventListener('click', () => controller.zoomIn())
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n11.setAttribute('viewBox', "0 0 24 24")
      n11.setAttribute('aria-hidden', "true")
      n11.setAttribute('data-icon', "")
      const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n12.setAttribute('d', "M12 5v14")
      n11.append(n12)
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n13.setAttribute('d', "M5 12h14")
      n11.append(n13)
      n10.append(n11)
      n4.append(n10)
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "zoom-pan-button")
      n14.setAttribute('aria-label', "Reset")
      n14.setAttribute('title', "Reset")
      n14.addEventListener('click', () => controller.reset())
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n15.setAttribute('viewBox', "0 0 24 24")
      n15.setAttribute('aria-hidden', "true")
      n15.setAttribute('data-icon', "")
      const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n16.setAttribute('d', "M3 12a9 9 0 0 1 15-6.7L21 8")
      n15.append(n16)
      const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n17.setAttribute('d', "M21 3v5h-5")
      n15.append(n17)
      const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n18.setAttribute('d', "M21 12a9 9 0 0 1-15 6.7L3 16")
      n15.append(n18)
      const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n19.setAttribute('d', "M3 21v-5h5")
      n15.append(n19)
      n14.append(n15)
      n4.append(n14)
      return { nodes: [n4], update: () => {
        n5.toggleAttribute('disabled', Boolean(!state.canZoomOut))
        n9.data = text(state.percent)
        n10.toggleAttribute('disabled', Boolean(!state.canZoomIn))
        n14.toggleAttribute('disabled', Boolean(!state.zoomed))
      } }
    }, undefined)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-dragging', state.dragging ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1.style.setProperty('--x', text(state.x))
      n1.style.setProperty('--y', text(state.y))
      n1.style.setProperty('--scale', text(state.scale))
      n3show(Boolean(state.controls))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'zoom-pan', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','reset':'Go back to the starting scale, centred.','zoomTo':'Zoom to a scale, like 2 for twice the size.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineZoomPan(tag = 'us-zoom-pan') {
  if (!customElements.get(tag)) customElements.define(tag, ZoomPanElement)
}
