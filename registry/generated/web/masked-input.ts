// Generated from registry/masked-input/masked-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.
// <us-masked-input>: set `value`, `mask`, `preset`, `currency`, `locale`, `placeholder`, `label` as properties, listen for "valuechange" (the event's detail).
import { createMaskedInput, type MaskPreset } from '@uispace/core/masked-input'
import { attr, text, toggle } from '@uispace/web/render'

export class MaskedInputElement extends HTMLElement {

  #controller = createMaskedInput({
    value: undefined,
    mask: undefined,
    preset: undefined,
    currency: undefined,
    locale: undefined,
    placeholder: undefined,
    label: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #mask?: string
  get mask(): string | undefined { return this.#mask }
  set mask(value: string | undefined) {
    this.#mask = value
    this.#controller.setMask(value)
  }

  #preset?: MaskPreset
  get preset(): MaskPreset | undefined { return this.#preset }
  set preset(value: MaskPreset | undefined) {
    this.#preset = value
    this.#controller.setPreset(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #locale?: string
  get locale(): string | undefined { return this.#locale }
  set locale(value: string | undefined) {
    this.#locale = value
    this.#controller.setLocale(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "masked-input")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "masked-input-unit")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createTextNode('')
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n3.data = text(state.before)
      } }
    }, undefined)
    n0.append(n1)
    const n4 = document.createElement('div')
    n4.setAttribute('data-slot', "masked-input-box")
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "masked-input-ghost")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createElement('i')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n5.append(n6)
    const n8 = document.createTextNode('')
    n5.append(n8)
    n4.append(n5)
    const n9 = document.createElement('input')
    n9.setAttribute('data-slot', "masked-input-field")
    n9.setAttribute('type', "text")
    n4.append(n9)
    n0.append(n4)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "masked-input-unit")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createTextNode('')
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n12.data = text(state.after)
      } }
    }, undefined)
    n0.append(n10)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "masked-input-done")
    n13.setAttribute('aria-hidden', "true")
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-complete', state.complete ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.before))
      n7.data = text(state.value)
      n8.data = text(state.rest)
      attr(n9, 'inputmode', state.mode)
      attr(n9, 'autocomplete', state.auto)
      attr(n9, 'placeholder', state.hint)
      attr(n9, 'aria-label', state.label)
      n10show(Boolean(state.after))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'masked-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineMaskedInput(tag = 'us-masked-input') {
  if (!customElements.get(tag)) customElements.define(tag, MaskedInputElement)
}
