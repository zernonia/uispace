// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that filters the items as you type; Enter opens the first.
// <us-sidebar-search>: a part of <us-sidebar-root>, which it shares the controller with.
import { attr } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarSearchElement extends HTMLElement {
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['placeholder']
  attributeChangedCallback() {
    this.#update?.()
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder ?? (this.getAttribute('placeholder') ?? undefined) as string }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#update?.()
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<SidebarRootElement>('us-sidebar-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const n0 = document.createElement('label')
    n0.setAttribute('data-slot', "sidebar-search")
    const n1 = document.createElement('input')
    n1.setAttribute('type', "text")
    n1.setAttribute('autocomplete', "off")
    n0.append(n1)
    const update = () => {
      attr(n0, 'data-tip', (this.placeholder ?? 'Search'))
      attr(n1, 'placeholder', (this.placeholder ?? 'Search'))
      attr(n1, 'aria-label', (this.placeholder ?? 'Search'))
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

export function defineSidebarSearch(tag = 'us-sidebar-search') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarSearchElement)
}
