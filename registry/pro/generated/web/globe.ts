// Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
// <us-globe>: set `color`, `speed` as properties, listen for  (the event's detail).
import { createGlobe } from '@uispace/pro/globe'
import { attr } from '@uispace/web/render'

export class GlobeElement extends HTMLElement {

  #controller = createGlobe({
    color: undefined,
    speed: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #color?: string
  get color(): string | undefined { return this.#color }
  set color(value: string | undefined) {
    this.#color = value
    this.#controller.setColor(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "globe")
    n0.setAttribute('role', "img")
    n0.setAttribute('aria-label', "A spinning globe")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "globe-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const update = () => {
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'globe', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineGlobe(tag = 'us-globe') {
  if (!customElements.get(tag)) customElements.define(tag, GlobeElement)
}
