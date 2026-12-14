// Generated from registry/badge/badge.spec.mjs: edit the spec, then run `pnpm generate`.
// A small label for status, counts and tags.
// <us-badge>: set `variant` as properties, listen for  (the event's detail); children fill the content.
import { createBadge, type BadgeVariant } from '@uispace/core/badge'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class BadgeElement extends HTMLElement {

  #given?: Node[]
  #controller = createBadge({
    variant: undefined,
  })
  #unsubscribe?: () => void

  #variant?: BadgeVariant
  get variant(): BadgeVariant | undefined { return this.#variant }
  set variant(value: BadgeVariant | undefined) {
    this.#variant = value
    this.#controller.setVariant(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "badge")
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
      attr(n0, 'data-variant', state.variant ?? 'default')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'badge', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineBadge(tag = 'us-badge') {
  if (!customElements.get(tag)) customElements.define(tag, BadgeElement)
}
