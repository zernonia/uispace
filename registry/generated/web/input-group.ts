// Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
// <us-input-group>: set `value`, `placeholder`, `type` as properties, listen for "valuechange" (the event's detail); children fill slot="prefix", slot="suffix".
import { createInputGroup } from '@uispace/core/input-group'
import { attr, slotted } from '@uispace/web/render'

export class InputGroupElement extends HTMLElement {

  #given?: Node[]
  #controller = createInputGroup({
    value: undefined,
    placeholder: undefined,
    type: undefined,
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

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #type?: string
  get type(): string | undefined { return this.#type }
  set type(value: string | undefined) {
    this.#type = value
    this.#controller.setType(value)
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
    const n0 = document.createElement('label')
    n0.setAttribute('data-slot', "input-group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "input-group-addon")
    n1.setAttribute('data-side', "start")
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'prefix')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('input')
    n3.setAttribute('data-slot', "input")
    n0.append(n3)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "input-group-addon")
    n4.setAttribute('data-side', "end")
    const n5 = document.createElement('span')
    n5.style.display = 'contents'
    const n5given = slotted(given, 'suffix')
    const n5render = n5given.length ? () => n5given : undefined
    if (!n5render) (() => {

      n5.append()
      return () => {
      }
    })()
    if (n5render) n5.append(...[n5render()].flat())
    n4.append(n5)
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n3, 'type', state.type)
      attr(n3, 'placeholder', state.placeholder)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'input-group', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineInputGroup(tag = 'us-input-group') {
  if (!customElements.get(tag)) customElements.define(tag, InputGroupElement)
}
