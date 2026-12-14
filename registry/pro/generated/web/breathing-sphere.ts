// Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
// A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
// <us-breathing-sphere>: set `colors`, `speed` as properties, listen for  (the event's detail); children fill the content.
import { createBreathingSphere } from '@uispace/pro/breathing-sphere'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class BreathingSphereElement extends HTMLElement {

  #given?: Node[]
  #controller = createBreathingSphere({
    colors: undefined,
    speed: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "breathing-sphere")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "breathing-sphere-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "breathing-sphere-content")
    const n3 = document.createElement('span')
    n3.style.display = 'contents'
    const n3given = slotted(given, 'default')
    const n3render = n3given.length ? () => n3given : undefined
    const n3fallback = n3render ? undefined : (() => {

      n3.append()
      return () => {
      }
    })()
    if (n3render) n3.append(...[n3render()].flat())
    n2.append(n3)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'breathing-sphere', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineBreathingSphere(tag = 'us-breathing-sphere') {
  if (!customElements.get(tag)) customElements.define(tag, BreathingSphereElement)
}
