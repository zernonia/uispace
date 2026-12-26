// Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.
// <us-angle-slider>: set `value`, `step` as properties, listen for "valuechange" (the event's detail).
import { createAngleSlider } from '@uispace/core/angle-slider'
import { attr, text } from '@uispace/web/render'

export class AngleSliderElement extends HTMLElement {

  #controller = createAngleSlider({
    value: undefined,
    step: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: number
  get value(): number | undefined { return this.#value }
  set value(value: number | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #step?: number
  get step(): number | undefined { return this.#step }
  set step(value: number | undefined) {
    this.#step = value
    this.#controller.setStep(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "angle-slider")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "angle-slider-dial")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "angle-slider-arc")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "angle-slider-hand")
    const n4 = document.createElement('span')
    n4.setAttribute('role', "slider")
    n4.setAttribute('tabindex', "0")
    n4.setAttribute('data-slot', "angle-slider-thumb")
    n4.setAttribute('aria-label', "Angle")
    n4.setAttribute('aria-valuemin', "0")
    n4.setAttribute('aria-valuemax', "359")
    n3.append(n4)
    n1.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "angle-slider-value")
    const n6 = document.createTextNode('')
    n5.append(n6)
    const n7 = document.createTextNode("°")
    n5.append(n7)
    n1.append(n5)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-dragging', state.dragging ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--angle', text(state.value + 'deg'))
      attr(n4, 'aria-valuenow', state.value)
      attr(n4, 'aria-valuetext', state.value + ' degrees')
      n6.data = text(state.value)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'angle-slider', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAngleSlider(tag = 'us-angle-slider') {
  if (!customElements.get(tag)) customElements.define(tag, AngleSliderElement)
}
