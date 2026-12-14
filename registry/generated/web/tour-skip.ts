// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// Ends the tour early (`finish` reports it not completed).
// <us-tour-skip>: a part of <us-tour-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { TourRootElement } from './tour-root'

export class TourSkipElement extends HTMLElement {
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
    const n0 = document.createElement('button')
    n0.setAttribute('type', "button")
    n0.setAttribute('data-slot', "tour-skip")
    n0.addEventListener('click', () => controller.close())
    const n1 = document.createElement('span')
    n1.style.display = 'contents'
    const n1given = slotted(given, 'default')
    const n1render = n1given.length ? () => n1given : undefined
    const n1fallback = n1render ? undefined : (() => {
      const n2 = document.createTextNode("Skip")
      n1.append(n2)
      return () => {
      }
    })()
    if (n1render) n1.append(...[n1render()].flat())
    n0.append(n1)
    const update = () => {
      state = controller.getState()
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

export function defineTourSkip(tag = 'us-tour-skip') {
  if (!customElements.get(tag)) customElements.define(tag, TourSkipElement)
}
