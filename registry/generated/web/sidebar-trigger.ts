// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Collapses the sidebar to icons, and back.
// <us-sidebar-trigger>: a part of <us-sidebar-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarTriggerElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<SidebarRootElement>('us-sidebar-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('button')
    n0.setAttribute('type', "button")
    n0.setAttribute('data-slot', "sidebar-toggle")
    n0.addEventListener('click', () => controller.toggle())
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.toggleLabel)
      attr(n0, 'aria-expanded', state.collapsed ? 'false' : 'true')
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

export function defineSidebarTrigger(tag = 'us-sidebar-trigger') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarTriggerElement)
}
