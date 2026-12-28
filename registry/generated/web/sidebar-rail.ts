// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// The edge: drag it (or use the arrow keys) to resize, past the smallest width to collapse, double-click for the first width.
// <us-sidebar-rail>: a part of <us-sidebar-root>, which it shares the controller with.
import { attr } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarRailElement extends HTMLElement {
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<SidebarRootElement>('us-sidebar-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    let state = controller.getState()
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "sidebar-rail")
    n0.setAttribute('role', "separator")
    n0.setAttribute('tabindex', "0")
    n0.setAttribute('aria-orientation', "vertical")
    n0.setAttribute('aria-label', "Sidebar width")
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-valuenow', state.width)
      attr(n0, 'aria-valuemin', state.minWidth)
      attr(n0, 'aria-valuemax', state.maxWidth)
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

export function defineSidebarRail(tag = 'us-sidebar-rail') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarRailElement)
}
