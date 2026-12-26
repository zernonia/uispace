// Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
// A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
// <us-low-poly-planet>: set `colors`, `speed` as properties, listen for  (the event's detail); children fill the content.
import { createLowPolyPlanet } from '@uispace/pro/low-poly-planet'
import { attr, slotted } from '@uispace/web/render'

export class LowPolyPlanetElement extends HTMLElement {

  #given?: Node[]
  #controller = createLowPolyPlanet({
    colors: undefined,
    speed: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #colors?: string[]
  get colors(): string[] | undefined { return this.#colors }
  set colors(value: string[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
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
    const given = (this.#given ??= [...this.childNodes])
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "low-poly-planet")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "low-poly-planet-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "low-poly-planet-content")
    const n3 = document.createElement('span')
    n3.style.display = 'contents'
    const n3given = slotted(given, 'default')
    const n3render = n3given.length ? () => n3given : undefined
    if (!n3render) (() => {

      n3.append()
      return () => {
      }
    })()
    if (n3render) n3.append(...[n3render()].flat())
    n2.append(n3)
    n0.append(n2)
    const update = () => {
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'low-poly-planet', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLowPolyPlanet(tag = 'us-low-poly-planet') {
  if (!customElements.get(tag)) customElements.define(tag, LowPolyPlanetElement)
}
