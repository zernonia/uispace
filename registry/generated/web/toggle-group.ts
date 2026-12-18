// Generated from registry/toggle-group/toggle-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Options where one (or several) can be on; a pill springs to the chosen one. Arrow keys move between them.
// <us-toggle-group>: set `items`, `value`, `multiple` as properties, listen for "valuechange" (the event's detail).
import { createToggleGroup, type ToggleOption } from '@uispace/core/toggle-group'
import { attr, keyed, text } from '@uispace/web/render'

export class ToggleGroupElement extends HTMLElement {

  #controller = createToggleGroup({
    items: [] as ToggleOption[],
    value: undefined,
    multiple: undefined,
    onValueChange: (detail) => this.dispatchEvent(new CustomEvent('valuechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #items: ToggleOption[] = [] as ToggleOption[]
  get items(): ToggleOption[] { return this.#items }
  set items(value: ToggleOption[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  #value?: string[]
  get value(): string[] | undefined { return this.#value }
  set value(value: string[] | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #multiple?: boolean
  get multiple(): boolean | undefined { return this.#multiple }
  set multiple(value: boolean | undefined) {
    this.#multiple = value
    this.#controller.setMultiple(value)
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
    n0.setAttribute('role', "group")
    n0.setAttribute('data-slot', "toggle-group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "toggle-group-pill")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (item: any) => item.value, (item: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "toggle-group-item")
      n3.addEventListener('click', () => controller.toggle(item.value))
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        item = next
        attr(n3, 'data-value', item.value)
        attr(n3, 'aria-pressed', item.on ? 'true' : 'false')
        attr(n3, 'tabindex', item.tabindex)
        n3.toggleAttribute('disabled', Boolean(item.disabled))
        n4.data = text(item.label)
      }
      update(item)
      return { node: n3, update }
    })
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-multiple', state.multiple ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'toggle-group', controller: controller, agent: {'actions':{'toggle':'Switch an option on or off: pass its value.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineToggleGroup(tag = 'us-toggle-group') {
  if (!customElements.get(tag)) customElements.define(tag, ToggleGroupElement)
}
