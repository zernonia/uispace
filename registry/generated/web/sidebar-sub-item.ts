// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A page inside a Sub. Its children are the label.
// <us-sidebar-sub-item>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, slotted, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarSubItemElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['value', 'href']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value?: string
  get value(): string { return this.#value ?? (this.getAttribute('value') ?? '') as string }
  set value(value: string) {
    this.#value = value
    this.#update?.()
  }

  #href?: string
  get href(): string | undefined { return this.#href ?? (this.getAttribute('href') ?? undefined) as string }
  set href(value: string | undefined) {
    this.#href = value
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
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('a')
      n2.setAttribute('data-slot', "sidebar-sublink")
      n2.addEventListener('click', () => controller.select(this.value))
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "sidebar-text")
      const n4 = document.createElement('span')
      n4.style.display = 'contents'
      const n4given = slotted(given, 'default')
      const n4render = n4given.length ? () => n4given : undefined
      if (!n4render) (() => {

        n4.append()
        return () => {
        }
      })()
      if (n4render) n4.append(...[n4render()].flat())
      n3.append(n4)
      n2.append(n3)
      return { nodes: [n2], update: () => {
        attr(n2, 'href', this.href)
        attr(n2, 'aria-current', state.value === this.value ? 'page' : undefined)
      } }
    }, () => {
      const n5 = document.createElement('button')
      n5.setAttribute('type', "button")
      n5.setAttribute('data-slot', "sidebar-sublink")
      n5.addEventListener('click', () => controller.select(this.value))
      const n6 = document.createElement('span')
      n6.setAttribute('data-slot', "sidebar-text")
      const n7 = document.createElement('span')
      n7.style.display = 'contents'
      const n7given = slotted(given, 'default')
      const n7render = n7given.length ? () => n7given : undefined
      if (!n7render) (() => {

        n7.append()
        return () => {
        }
      })()
      if (n7render) n7.append(...[n7render()].flat())
      n6.append(n7)
      n5.append(n6)
      return { nodes: [n5], update: () => {
        attr(n5, 'aria-current', state.value === this.value ? 'page' : undefined)
      } }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      n1show(Boolean(this.href))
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

export function defineSidebarSubItem(tag = 'us-sidebar-sub-item') {
  if (!customElements.get(tag)) customElements.define(tag, SidebarSubItemElement)
}
