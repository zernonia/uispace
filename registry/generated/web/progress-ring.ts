// Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
// A circular meter whose arc springs to the value while the number counts along.
// <us-progress-ring>: set `value`, `max` as properties, listen for  (the event's detail).
import { createProgressRing } from '@uispace/core/progress-ring'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ProgressRingElement extends HTMLElement {

  #given?: Node[]
  #controller = createProgressRing({
    value: undefined as unknown as number,
    max: undefined,
  })
  #unsubscribe?: () => void

  #value: number = undefined as unknown as number
  get value(): number { return this.#value }
  set value(value: number) {
    this.#value = value
    this.#controller.setValue(value)
  }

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
    n0.setAttribute('data-slot', "progress-ring")
    n0.setAttribute('role', "progressbar")
    n0.setAttribute('aria-label', "Progress")
    n0.setAttribute('aria-valuemin', "0")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "progress-ring-value")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-valuemax', state.max)
      attr(n0, 'aria-valuenow', state.value)
      n2.data = text(state.label)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'progress-ring', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineProgressRing(tag = 'us-progress-ring') {
  if (!customElements.get(tag)) customElements.define(tag, ProgressRingElement)
}
