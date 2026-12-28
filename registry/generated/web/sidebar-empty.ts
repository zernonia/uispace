// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when the search finds nothing. Goes in the Nav.
// <us-sidebar-empty>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { slotted } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarEmptyElement extends HTMLElement {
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
    const n0 = document.createElement('p')
    n0.setAttribute('data-slot', "sidebar-empty")
    n0.setAttribute('role', "status")
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    if (!n1render) (() => {
      const n2 = document.createTextNode("Nothing found")
      n1.append(n2)
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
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

export function defineSidebarEmpty(tag = 'us-sidebar-empty') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarEmptyElement)
}
