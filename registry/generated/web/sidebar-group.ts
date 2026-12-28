// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.
// <us-sidebar-group>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarGroupElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['label', 'collapsible', 'closed']
  attributeChangedCallback() {
    this.#update?.()
  }

  #label?: string
  get label(): string | undefined { return this.#label ?? (this.getAttribute('label') ?? undefined) as string }
  set label(value: string | undefined) {
    this.#label = value
    this.#update?.()
  }

  #collapsible?: boolean
  get collapsible(): boolean | undefined { return this.#collapsible ?? this.hasAttribute('collapsible') }
  set collapsible(value: boolean | undefined) {
    this.#collapsible = value
    this.#update?.()
  }

  #closed?: boolean
  get closed(): boolean | undefined { return this.#closed ?? this.hasAttribute('closed') }
  set closed(value: boolean | undefined) {
    this.#closed = value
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
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "sidebar-label")
      n2.addEventListener('click', () => controller.fold(this.label ?? '', state.closed[this.label ?? ''] ?? !!this.closed))
      const n3 = document.createTextNode('')
      n2.append(n3)
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "sidebar-caret")
      n4.setAttribute('aria-hidden', "true")
      n2.append(n4)
      return { nodes: [n2], update: () => {
        attr(n2, 'aria-expanded', (!state.query && (state.closed[this.label ?? ''] ?? !!this.closed)) ? 'false' : 'true')
        n3.data = text((this.label ?? ''))
      } }
    }, () => {
      const n5 = document.createComment('if')
      const n5show = toggle(n5, () => {
        const n6 = document.createElement('p')
        n6.setAttribute('data-slot', "sidebar-label")
        const n7 = document.createTextNode('')
        n6.append(n7)
        return { nodes: [n6], update: () => {
          n7.data = text((this.label ?? ''))
        } }
      }, undefined)
      return { nodes: [n5], update: () => {
        n5show(Boolean((this.label ?? '')))
      } }
    })
    n0.append(n1)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "sidebar-list")
    const n9 = document.createElement('ul')
    const n10 = document.createElement('span')
    n10.style.display = 'contents'
    const n10given = slotted(given, 'default')
    const n10render = n10given.length ? () => n10given : undefined
    if (!n10render) (() => {

      n10.append()
      return () => {
      }
    })()
    if (n10render) n10.append(...[n10render()].flat())
    n9.append(n10)
    n8.append(n9)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-closed', (!state.query && (state.closed[this.label ?? ''] ?? !!this.closed)) ? '' : undefined)
      n1show(Boolean(this.collapsible))
      n8.toggleAttribute('inert', Boolean((!state.query && (state.closed[this.label ?? ''] ?? !!this.closed))))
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
