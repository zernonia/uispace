// Generated from registry/magnetic/magnetic.spec.mjs: edit the spec, then run `pnpm generate`.
// Whatever you put inside leans toward a nearby pointer and springs back when it leaves.
// <us-magnetic>: set `strength` as properties, listen for  (the event's detail); children fill the content.
import { createMagnetic } from '@uispace/core/magnetic'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class MagneticElement extends HTMLElement {

  #given?: Node[]
  #controller = createMagnetic({
    strength: undefined,
  })
  #unsubscribe?: () => void

  #strength?: number
  get strength(): number | undefined { return this.#strength }
  set strength(value: number | undefined) {
    this.#strength = value
    this.#controller.setStrength(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "magnetic")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "magnetic-content")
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
    n0.append(n1)
    const update = () => {
      state = controller.getState()
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'magnetic', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineMagnetic(tag = 'us-magnetic') {
  if (!customElements.get(tag)) customElements.define(tag, MagneticElement)
}
