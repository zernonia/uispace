// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Which step this is: 2 of 4.
// <us-tour-count>: a part of <us-tour-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { TourRootElement } from './tour-root'

export class TourCountElement extends HTMLElement {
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
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "tour-count")
    const n1 = document.createTextNode('')
    n0.append(n1)
    const n2 = document.createTextNode(" of ")
    n0.append(n2)
    const n3 = document.createTextNode('')
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      n1.data = text(state.number)
      n3.data = text(state.count)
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

export function defineTourCount(tag = 'us-tour-count') {
  if (!customElements.get(tag)) customElements.define(tag, TourCountElement)
}
