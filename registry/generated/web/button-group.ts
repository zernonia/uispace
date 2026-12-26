// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
// <us-button-group>: set `orientation` as properties, listen for  (the event's detail); children fill the content.
import { createButtonGroup } from '@uispace/core/button-group'
import { attr, slotted } from '@uispace/web/render'

export class ButtonGroupElement extends HTMLElement {

  #given?: Node[]
  #controller = createButtonGroup({
    orientation: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #orientation?: 'horizontal' | 'vertical'
  get orientation(): 'horizontal' | 'vertical' | undefined { return this.#orientation }
  set orientation(value: 'horizontal' | 'vertical' | undefined) {
    this.#orientation = value
    this.#controller.setOrientation(value)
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
    n0.setAttribute('role', "group")
    n0.setAttribute('data-slot', "button-group")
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
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-orientation', state.orientation ?? 'horizontal')
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'button-group', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineButtonGroup(tag = 'us-button-group') {
  if (!customElements.get(tag)) customElements.define(tag, ButtonGroupElement)
}
