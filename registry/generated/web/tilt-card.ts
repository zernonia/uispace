// Generated from registry/tilt-card/tilt-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card that turns toward the pointer in 3D, with glare where the light catches it.
// <us-tilt-card>: set `max` as properties, listen for  (the event's detail); children fill the content.
import { createTiltCard } from '@uispace/core/tilt-card'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class TiltCardElement extends HTMLElement {

  #given?: Node[]
  #controller = createTiltCard({
    max: undefined,
  })
  #unsubscribe?: () => void

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "tilt-card")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "tilt-card-inner")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    const n2fallback = n2render ? undefined : (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "tilt-card-glare")
    n3.setAttribute('aria-hidden', "true")
    n1.append(n3)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'tilt-card', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineTiltCard(tag = 'us-tilt-card') {
  if (!customElements.get(tag)) customElements.define(tag, TiltCardElement)
}
