// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items.
// <us-sidebar-group>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarGroupElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['label']
  attributeChangedCallback() {
    this.#update?.()
  }

  #label?: string
  get label(): string { return this.#label ?? (this.getAttribute('label') ?? '') as string }
  set label(value: string) {
    this.#label = value
    this.#update?.()
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<SidebarRootElement>('us-sidebar-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "sidebar-group")
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "sidebar-label")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('ul')
    const n4 = document.createElement('span')
    n4.style.display = 'contents'
    const n4given = slotted(given, 'default')
    const n4render = n4given.length ? () => n4given : undefined
    const n4fallback = n4render ? undefined : (() => {

      n4.append()
      return () => {
      }
    })()
    if (n4render) n4.append(...[n4render()].flat())
    n3.append(n4)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      n2.data = text(this.label)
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

export function defineSidebarGroup(tag = 'us-sidebar-group') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarGroupElement)
}
