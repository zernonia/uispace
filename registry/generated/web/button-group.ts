// Generated from registry/button-group/button-group.spec.mjs: edit the spec, then run `pnpm generate`.
// Buttons joined into one control, horizontal or vertical.
// <us-button-group>: set `orientation` as properties, listen for  (the event's detail); children fill the content.
import { createButtonGroup } from '@uispace/core/button-group'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class ButtonGroupElement extends HTMLElement {

  #given?: Node[]
  #controller = createButtonGroup({
    orientation: undefined,
  })
  #unsubscribe?: () => void

  #orientation?: 'horizontal' | 'vertical'
  get orientation(): 'horizontal' | 'vertical' | undefined { return this.#orientation }
  set orientation(value: 'horizontal' | 'vertical' | undefined) {
    this.#orientation = value
    this.#controller.setOrientation(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('role', "group")
    n0.setAttribute('data-slot', "button-group")
    root = n0
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {

      n1.append()
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-orientation', state.orientation ?? 'horizontal')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'button-group', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineButtonGroup(tag = 'us-button-group') {
  if (!customElements.get(tag)) customElements.define(tag, ButtonGroupElement)
}
