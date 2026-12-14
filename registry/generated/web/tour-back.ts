// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Back a step; hidden on the first. Its children are its label.
// <us-tour-back>: a part of <us-tour-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { TourRootElement } from './tour-root'

export class TourBackElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<TourRootElement>('us-tour-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createComment('if')
    const n0show = toggle(n0, () => {
      const n1 = document.createElement('button')
      n1.setAttribute('type', "button")
      n1.setAttribute('data-slot', "tour-back")
      n1.addEventListener('click', () => controller.back())
      const n2 = document.createElement('span')
      n2.style.display = 'contents'
      const n2given = slotted(given, 'default')
      const n2render = n2given.length ? () => n2given : undefined
      const n2fallback = n2render ? undefined : (() => {
        const n3 = document.createTextNode("Back")
        n2.append(n3)
        return () => {
        }
      })()
      if (n2render) n2.append(...[n2render()].flat())
      n1.append(n2)
      return { nodes: [n1], update: () => {
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(!state.first))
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

export function defineTourBack(tag = 'us-tour-back') {
  if (!customElements.get(tag)) customElements.define(tag, TourBackElement)
}
