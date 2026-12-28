// Generated from registry/number-scrubber/number-scrubber.spec.mjs: edit the spec, then run `pnpm generate`.
// A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.
// <us-number-scrubber>: set `value`, `min`, `max`, `step`, `label`, `unit`, `ruler`, `disabled` as properties, listen for "valuechange", "commit" (the event's detail); children fill the content.
import { createNumberScrubber } from '@uispace/core/number-scrubber'
import { attr, slotted, text, toggle } from '@uispace/web/render'

export class NumberScrubberElement extends HTMLElement {

  #given?: Node[]
  #controller = createNumberScrubber({
    value: undefined,
    min: undefined,
    max: undefined,
    step: undefined,
    label: undefined,
    unit: undefined,
    ruler: undefined,
    disabled: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
    onCommit: (detail) => this.dispatchEvent(new CustomEvent('commit', { detail })),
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

  #min?: number
  get min(): number | undefined { return this.#min }
  set min(value: number | undefined) {
    this.#min = value
    this.#controller.setMin(value)
  }

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
  }

  #step?: number
  get step(): number | undefined { return this.#step }
  set step(value: number | undefined) {
    this.#step = value
    this.#controller.setStep(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #unit?: string
  get unit(): string | undefined { return this.#unit }
  set unit(value: string | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  #ruler?: boolean
  get ruler(): boolean | undefined { return this.#ruler }
  set ruler(value: boolean | undefined) {
    this.#ruler = value
    this.#controller.setRuler(value)
  }

  #disabled?: boolean
  get disabled(): boolean | undefined { return this.#disabled }
  set disabled(value: boolean | undefined) {
    this.#disabled = value
    this.#controller.setDisabled(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "number-scrubber")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('div')
      n3.setAttribute('data-slot', "number-scrubber-ruler")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createElement('i')
      n4.setAttribute('data-slot', "number-scrubber-marks")
      n3.append(n4)
      const n5 = document.createElement('i')
      n5.setAttribute('data-slot', "number-scrubber-needle")
      n3.append(n5)
      return { nodes: [n3], update: () => {
      } }
    }, undefined)
    n0.append(n2)
    const n6 = document.createElement('label')
    n6.setAttribute('data-slot', "number-scrubber-field")
    const n7 = document.createElement('span')
    n7.setAttribute('data-slot', "number-scrubber-label")
    const n8 = document.createTextNode('')
    n7.append(n8)
    n6.append(n7)
    const n9 = document.createElement('input')
    n9.setAttribute('data-slot', "number-scrubber-input")
    n9.setAttribute('type', "text")
    n9.setAttribute('inputmode', "decimal")
    n9.setAttribute('autocomplete', "off")
    n9.setAttribute('role', "spinbutton")
    n6.append(n9)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-disabled', state.disabled ? '' : undefined)
      attr(n0, 'data-ruler', state.ruler ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2show(Boolean(state.ruler))
      n8.data = text(state.label)
      attr(n9, 'aria-valuenow', state.value)
      attr(n9, 'aria-valuemin', state.min)
      attr(n9, 'aria-valuemax', state.max)
      attr(n9, 'aria-valuetext', state.said)
      n9.toggleAttribute('disabled', Boolean(state.disabled))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'number-scrubber', controller: controller, agent: {'actions':{'set':'Set the number.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNumberScrubber(tag = 'us-number-scrubber') {
  if (!customElements.get(tag)) customElements.define(tag, NumberScrubberElement)
}
