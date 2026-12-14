// Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
// <us-globe>: set `color`, `speed` as properties, listen for  (the event's detail).
import { createGlobe } from '@uispace/pro/globe'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class GlobeElement extends HTMLElement {

  #given?: Node[]
  #controller = createGlobe({
    color: undefined,
    speed: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "globe")
    n0.setAttribute('role', "img")
    n0.setAttribute('aria-label', "A spinning globe")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "globe-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'globe', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineGlobe(tag = 'us-globe') {
  if (!customElements.get(tag)) customElements.define(tag, GlobeElement)
}
