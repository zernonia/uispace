// Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
// A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
// <us-dot-field>: set `color` as properties, listen for  (the event's detail); children fill the content.
import { createDotField } from '@uispace/scenes/dot-field'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class DotFieldElement extends HTMLElement {

  #given?: Node[]
  #controller = createDotField({
    color: undefined,
  })
  #unsubscribe?: () => void

  #color?: string
  get color(): string | undefined { return this.#color }
  set color(value: string | undefined) {
    this.#color = value
    this.#controller.setColor(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "dot-field")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "dot-field-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "dot-field-content")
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
    Reflect.set(root, Symbol.for('uispace'), { name: 'dot-field', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineDotField(tag = 'us-dot-field') {
  if (!customElements.get(tag)) customElements.define(tag, DotFieldElement)
}
