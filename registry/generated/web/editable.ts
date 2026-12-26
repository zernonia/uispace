// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.
// <us-editable>: set `value`, `placeholder` as properties, listen for "valuechange" (the event's detail).
import { createEditable } from '@uispace/core/editable'
import { attr, text, toggle } from '@uispace/web/render'

export class EditableElement extends HTMLElement {

  #controller = createEditable({
    value: undefined as unknown as string,
    placeholder: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value: string = undefined as unknown as string
  get value(): string { return this.#value }
  set value(value: string) {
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
    n0.setAttribute('data-slot', "editable")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('input')
      n2.setAttribute('data-slot', "editable-input")
      return { nodes: [n2], update: () => {
        attr(n2, 'aria-label', state.placeholder)
      } }
    }, () => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "editable-preview")
      n3.addEventListener('click', () => controller.edit())
      const n4 = document.createTextNode('')
      n3.append(n4)
      const n5 = document.createElement('span')
      n5.setAttribute('data-slot', "editable-icon")
      n5.setAttribute('aria-hidden', "true")
      n3.append(n5)
      return { nodes: [n3], update: () => {
        attr(n3, 'data-placeholder', state.value ? undefined : '')
        n4.data = text(state.value || state.placeholder)
      } }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-editing', state.editing ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.editing))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'editable', controller: controller, agent: {'actions':{'edit':'Turn the text into a field.','submit':'Save what is in the field.','cancel':'Put the text back as it was.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineEditable(tag = 'us-editable') {
  if (!customElements.get(tag)) customElements.define(tag, EditableElement)
}
