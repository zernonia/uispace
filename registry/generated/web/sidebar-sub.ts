// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item that unfolds to SubItems: `value` names it, `label` and `icon` show on its row.
// <us-sidebar-sub>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarSubElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['value', 'label', 'icon']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string { return this.#value ?? (this.getAttribute('value') ?? '') as string }
  set value(value: string) {
    this.#value = value
    this.#update?.()
  }

  #label?: string
  get label(): string { return this.#label ?? (this.getAttribute('label') ?? '') as string }
  set label(value: string) {
    this.#label = value
    this.#update?.()
  }

  #icon?: string
  get icon(): string | undefined { return this.#icon ?? (this.getAttribute('icon') ?? undefined) as string }
  set icon(value: string | undefined) {
    this.#icon = value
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
    const n0 = document.createElement('li')
    n0.setAttribute('data-slot', "sidebar-item")
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "sidebar-link")
    n1.addEventListener('click', () => controller.expand(this.value))
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "sidebar-icon")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "sidebar-text")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "sidebar-caret")
    n6.setAttribute('aria-hidden', "true")
    n1.append(n6)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "sidebar-sub")
    const n8 = document.createElement('ul')
    const n9 = document.createElement('span')
    n9.style.display = 'contents'
    const n9given = slotted(given, 'default')
    const n9render = n9given.length ? () => n9given : undefined
    const n9fallback = n9render ? undefined : (() => {

      n9.append()
      return () => {
      }
    })()
    if (n9render) n9.append(...[n9render()].flat())
    n8.append(n9)
    n7.append(n8)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.openIds.includes(this.value) ? '' : undefined)
      attr(n1, 'title', this.label)
      attr(n1, 'aria-expanded', state.openIds.includes(this.value) ? 'true' : 'false')
      n3.data = text(this.icon ?? '')
      n5.data = text(this.label)
      n7.toggleAttribute('inert', Boolean(!state.openIds.includes(this.value)))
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

export function defineSidebarSub(tag = 'us-sidebar-sub') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarSubElement)
}
