// Generated from registry/ratio-slider/ratio-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.
// <us-ratio-slider>: set `value`, `leftLabel`, `rightLabel`, `step`, `disabled`, `sound` as properties, listen for "change" (the event's detail).
import { createRatioSlider } from '@uispace/core/ratio-slider'
import { attr, text } from '@uispace/web/render'

export class RatioSliderElement extends HTMLElement {

  #controller = createRatioSlider({
    value: undefined,
    leftLabel: undefined,
    rightLabel: undefined,
    step: undefined,
    disabled: undefined,
    sound: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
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

  #leftLabel?: string
  get leftLabel(): string | undefined { return this.#leftLabel }
  set leftLabel(value: string | undefined) {
    this.#leftLabel = value
    this.#controller.setLeftLabel(value)
  }

  #rightLabel?: string
  get rightLabel(): string | undefined { return this.#rightLabel }
  set rightLabel(value: string | undefined) {
    this.#rightLabel = value
    this.#controller.setRightLabel(value)
  }

  #step?: number
  get step(): number | undefined { return this.#step }
  set step(value: number | undefined) {
    this.#step = value
    this.#controller.setStep(value)
  }

  #disabled?: boolean
  get disabled(): boolean | undefined { return this.#disabled }
  set disabled(value: boolean | undefined) {
    this.#disabled = value
    this.#controller.setDisabled(value)
  }

  #sound?: boolean
  get sound(): boolean | undefined { return this.#sound }
  set sound(value: boolean | undefined) {
    this.#sound = value
    this.#controller.setSound(value)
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
    n0.setAttribute('data-slot', "ratio-slider")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "ratio-slider-bar")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "ratio-slider-left")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "ratio-slider-label")
    const n4 = document.createElement('b')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('small')
    const n7 = document.createTextNode('')
    n6.append(n7)
    const n8 = document.createTextNode("%")
    n6.append(n8)
    n3.append(n6)
    n2.append(n3)
    n1.append(n2)
    const n9 = document.createElement('span')
    n9.setAttribute('data-slot', "ratio-slider-handle")
    n9.setAttribute('role', "slider")
    n9.setAttribute('aria-valuemin', "0")
    n9.setAttribute('aria-valuemax', "100")
    n1.append(n9)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "ratio-slider-right")
    const n11 = document.createElement('span')
    n11.setAttribute('data-slot', "ratio-slider-label")
    const n12 = document.createElement('b')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n11.append(n12)
    const n14 = document.createElement('small')
    const n15 = document.createTextNode('')
    n14.append(n15)
    const n16 = document.createTextNode("%")
    n14.append(n16)
    n11.append(n14)
    n10.append(n11)
    n1.append(n10)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-disabled', state.disabled ? '' : undefined)
      attr(n0, 'data-compact-left', state.compactLeft ? '' : undefined)
      attr(n0, 'data-compact-right', state.compactRight ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.leftLabel)
      n7.data = text(state.value)
      attr(n9, 'tabindex', state.disabled ? -1 : 0)
      attr(n9, 'aria-disabled', state.disabled ? 'true' : undefined)
      attr(n9, 'aria-label', state.label)
      attr(n9, 'aria-valuenow', state.value)
      attr(n9, 'aria-valuetext', state.valueText)
      n13.data = text(state.rightLabel)
      n15.data = text(state.right)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'ratio-slider', controller: controller, agent: {'actions':{'to':'Set the ratio, 0 to 100.'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRatioSlider(tag = 'us-ratio-slider') {
  if (!customElements.get(tag)) customElements.define(tag, RatioSliderElement)
}
