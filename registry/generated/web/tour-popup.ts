// Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
// The spotlight and the card that glide from step to step, while the tour runs. Its children are the card.
// <us-tour-popup>: a part of <us-tour-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { TourRootElement } from './tour-root'

export class TourPopupElement extends HTMLElement {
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
      const n1 = document.createElement('div')
      n1.setAttribute('data-slot', "tour-layer")
      const n2 = document.createElement('div')
      n2.setAttribute('data-slot', "tour-spotlight")
      n2.setAttribute('aria-hidden', "true")
      n1.append(n2)
      const n3 = document.createElement('div')
      n3.setAttribute('role', "dialog")
      n3.setAttribute('aria-modal', "false")
      n3.setAttribute('tabindex', "-1")
      n3.setAttribute('data-slot', "tour-card")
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
      n1.append(n3)
      return { nodes: [n1], update: () => {
        attr(n3, 'aria-label', state.step?.title ?? 'Tour')
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.open))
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

export function defineTourPopup(tag = 'us-tour-popup') {
  if (!customElements.get(tag)) customElements.define(tag, TourPopupElement)
}
