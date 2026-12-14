// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page: `value` names it, `icon` shows when collapsed, `badge` counts. Its children are the label.
// <us-sidebar-item>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarItemElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['value', 'icon', 'badge']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string { return this.#value ?? (this.getAttribute('value') ?? '') as string }
  set value(value: string) {
    this.#value = value
    this.#update?.()
  }

  #icon?: string
  get icon(): string | undefined { return this.#icon ?? (this.getAttribute('icon') ?? undefined) as string }
  set icon(value: string | undefined) {
    this.#icon = value
    this.#update?.()
  }

  #badge?: string
  get badge(): string | undefined { return this.#badge ?? (this.getAttribute('badge') ?? undefined) as string }
  set badge(value: string | undefined) {
    this.#badge = value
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
    n1.addEventListener('click', () => controller.select(this.value))
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "sidebar-icon")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "sidebar-text")
    const n5 = document.createElement('span')
    n5.style.display = 'contents'
    const n5given = slotted(given, 'default')
    const n5render = n5given.length ? () => n5given : undefined
    const n5fallback = n5render ? undefined : (() => {

      n5.append()
      return () => {
      }
    })()
    if (n5render) n5.append(...[n5render()].flat())
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "sidebar-badge")
      const n8 = document.createTextNode('')
      n7.append(n8)
      return { nodes: [n7], update: () => {
        n8.data = text(this.badge ?? '')
      } }
    }, undefined)
    n1.append(n6)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n1, 'aria-current', state.value === this.value ? 'page' : undefined)
      attr(n1, 'data-active', state.value === this.value ? '' : undefined)
      n3.data = text(this.icon ?? '')
      n6show(Boolean(this.badge))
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

export function defineSidebarItem(tag = 'us-sidebar-item') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarItemElement)
}
