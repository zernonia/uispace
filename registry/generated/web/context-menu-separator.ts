// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// A line between groups of items.
// <us-context-menu-separator>: a part of <us-context-menu-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { ContextMenuRootElement } from './context-menu-root'

export class ContextMenuSeparatorElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<ContextMenuRootElement>('us-context-menu-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('div')
    n0.setAttribute('role', "separator")
    n0.setAttribute('data-slot', "context-menu-separator")
    const update = () => {
      state = controller.getState()
    }
    // Placed first, so a part that is only a condition (shown while open) has a parent to draw into.
    this.replaceChildren(n0)
    update()
    this.#unsubscribe = controller.subscribe(update)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
  }
}

export function defineContextMenuSeparator(tag = 'us-context-menu-separator') {
  if (!customElements.get(tag)) customElements.define(tag, ContextMenuSeparatorElement)
}
