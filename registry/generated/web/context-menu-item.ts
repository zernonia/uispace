// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// One choice. `value` is what `select` reports; `disabled` skips it, `danger` colours it.
// <us-context-menu-item>: a part of <us-context-menu-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { ContextMenuRootElement } from './context-menu-root'

export class ContextMenuItemElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['value', 'disabled', 'danger']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string { return this.#value ?? (this.getAttribute('value') ?? '') as string }
  set value(value: string) {
    this.#value = value
    this.#update?.()
  }

  #disabled?: boolean
  get disabled(): boolean | undefined { return this.#disabled ?? this.hasAttribute('disabled') }
  set disabled(value: boolean | undefined) {
    this.#disabled = value
    this.#update?.()
  }

  #danger?: boolean
  get danger(): boolean | undefined { return this.#danger ?? this.hasAttribute('danger') }
  set danger(value: boolean | undefined) {
    this.#danger = value
    this.#update?.()
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<ContextMenuRootElement>('us-context-menu-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('button')
    n0.setAttribute('type', "button")
    n0.setAttribute('role', "menuitem")
    n0.setAttribute('tabindex', "-1")
    n0.setAttribute('data-slot', "context-menu-item")
    n0.addEventListener('click', () => controller.select(this.value))
    n0.addEventListener('pointerenter', () => controller.hover(this.value))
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
      attr(n0, 'data-value', this.value)
      attr(n0, 'data-highlighted', state.highlight === this.value ? '' : undefined)
      attr(n0, 'data-danger', this.danger ? '' : undefined)
      n0.toggleAttribute('disabled', Boolean(this.disabled))
    }
    // Placed first, so a part that is only a condition (shown while open) has a parent to draw into.
    this.replaceChildren(n0)
    update()
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
  }
}

export function defineContextMenuItem(tag = 'us-context-menu-item') {
  if (!customElements.get(tag)) customElements.define(tag, ContextMenuItemElement)
}
