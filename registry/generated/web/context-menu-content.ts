// Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
// The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.
// <us-context-menu-content>: a part of <us-context-menu-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { ContextMenuRootElement } from './context-menu-root'

export class ContextMenuContentElement extends HTMLElement {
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
    const n0 = document.createComment('if')
    const n0show = toggle(n0, () => {
      const n1 = document.createElement('div')
      n1.setAttribute('role', "menu")
      n1.setAttribute('tabindex', "-1")
      n1.setAttribute('data-slot', "context-menu-content")
      const n2 = document.createElement('span')
      n2.style.display = 'contents'
      const n2given = slotted(given, 'default')
      const n2render = n2given.length ? () => n2given : undefined
      const n2fallback = n2render ? undefined : (() => {

        n2.append()
        return () => {
        }
      })()
      if (n2render) n2.append(...[n2render()].flat())
      n1.append(n2)
      return { nodes: [n1], update: () => {
        n1.style.setProperty('--menu-x', text(state.x + 'px'))
        n1.style.setProperty('--menu-y', text(state.y + 'px'))
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.open))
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

export function defineContextMenuContent(tag = 'us-context-menu-content') {
  if (!customElements.get(tag)) customElements.define(tag, ContextMenuContentElement)
}
