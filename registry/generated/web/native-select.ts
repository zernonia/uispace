// Generated from registry/native-select/native-select.spec.mjs: edit the spec, then run `pnpm generate`.
// The platform's own select, styled to match: best for forms and phones.
// <us-native-select>: set `options`, `value`, `placeholder` as properties, listen for "valuechange" (the event's detail).
import { createNativeSelect, type SelectOption } from '@uispace/core/native-select'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class NativeSelectElement extends HTMLElement {

  #controller = createNativeSelect({
    options: [] as SelectOption[],
    value: undefined,
    placeholder: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #options: SelectOption[] = [] as SelectOption[]
  get options(): SelectOption[] { return this.#options }
  set options(value: SelectOption[]) {
    this.#options = value
    this.#controller.setItems(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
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
    n0.setAttribute('data-slot', "native-select")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('select')
    n1.setAttribute('data-slot', "native-select-field")
    const n2 = document.createComment('if')
    const n2show = toggle(n2, () => {
      const n3 = document.createElement('option')
      n3.setAttribute('value', "")
      n3.setAttribute('disabled', "")
      const n4 = document.createTextNode('')
      n3.append(n4)
      return { nodes: [n3], update: () => {
        n4.data = text(state.placeholder)
      } }
    }, undefined)
    n1.append(n2)
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (option: any) => option.value, (option: any) => {
      const n6 = document.createElement('option')
      const n7 = document.createTextNode('')
      n6.append(n7)
      const update = (next: any) => {
        option = next
        attr(n6, 'value', option.value)
        n6.toggleAttribute('disabled', Boolean(option.disabled))
        n7.data = text(option.label)
      }
      update(option)
      return { node: n6, update }
    })
    n1.append(n5)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.placeholder ?? 'Choose')
      n2show(Boolean(state.placeholder))
      n5list(state.options)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'native-select', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineNativeSelect(tag = 'us-native-select') {
  if (!customElements.get(tag)) customElements.define(tag, NativeSelectElement)
}
