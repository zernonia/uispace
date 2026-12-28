// Generated from registry/sidebar/sidebar.spec.mjs: edit the spec, then run `pnpm generate`.
// An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.
// <us-sidebar-sub>: a part of <us-sidebar-root>, which it shares the controller with; children fill the content.
import { attr, slotted, text, toggle } from '@uispace/web/render'
import type { SidebarRootElement } from './sidebar-root'

export class SidebarSubElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void
  #update?: () => void
  // Set as properties, or as attributes in HTML.
  static observedAttributes = ['value', 'label', 'icon', 'tint']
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

  #tint?: string
  get tint(): string | undefined { return this.#tint ?? (this.getAttribute('tint') ?? undefined) as string }
  set tint(value: string | undefined) {
    this.#tint = value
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
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n4.setAttribute('viewBox', "0 0 24 24")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n4.append(n5)
      return { nodes: [n4], update: () => {
        attr(n5, 'd', controller.icon((this.icon ?? '')).path)
      } }
    }, () => {
      const n6 = document.createComment('if')
      const n6show = toggle(n6, () => {
        const n7 = document.createElement('img')
        n7.setAttribute('alt', "")
        return { nodes: [n7], update: () => {
          attr(n7, 'src', controller.icon((this.icon ?? '')).src)
        } }
      }, () => {
        const n8 = document.createTextNode('')
        return { nodes: [n8], update: () => {
          n8.data = text(controller.icon((this.icon ?? '')).text)
        } }
      })
      return { nodes: [n6], update: () => {
        n6show(Boolean(controller.icon((this.icon ?? '')).src))
      } }
    })
    n2.append(n3)
    n1.append(n2)
    const n9 = document.createElement('span')
    n9.setAttribute('data-slot', "sidebar-text")
    const n10 = document.createTextNode('')
    n9.append(n10)
    n1.append(n9)
    const n11 = document.createElement('span')
    n11.setAttribute('data-slot', "sidebar-caret")
    n11.setAttribute('aria-hidden', "true")
    n1.append(n11)
    n0.append(n1)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "sidebar-sub")
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('data-slot', "sidebar-back")
    n13.addEventListener('click', () => controller.expand(this.value))
    const n14 = document.createTextNode('')
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('ul')
    const n16 = document.createElement('span')
    n16.style.display = 'contents'
    const n16given = slotted(given, 'default')
    const n16render = n16given.length ? () => n16given : undefined
    if (!n16render) (() => {

      n16.append()
      return () => {
      }
    })()
    if (n16render) n16.append(...[n16render()].flat())
    n15.append(n16)
    n12.append(n15)
    n0.append(n12)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-value', this.value)
      attr(n0, 'data-open', state.openIds.includes(this.value) ? '' : undefined)
      attr(n1, 'aria-expanded', state.openIds.includes(this.value) ? 'true' : 'false')
      attr(n2, 'data-tint', (this.tint ?? '') ? '' : undefined)
      n2.style.setProperty('--sidebar-tint', text((this.tint ?? '') || 'transparent'))
      n3show(Boolean(controller.icon((this.icon ?? '')).path))
      n10.data = text(this.label)
      n12.toggleAttribute('inert', Boolean(!(state.openIds.includes(this.value))))
      n14.data = text(this.label)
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
