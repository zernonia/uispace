// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The field, while editing: Enter or leaving saves, Escape cancels.
// <us-editable-input>: a part of <us-editable-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EditableRootElement } from './editable-root'

export class EditableInputElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<EditableRootElement>('us-editable-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createComment('if')
    const n0show = toggle(n0, () => {
      const n1 = document.createElement('input')
      n1.setAttribute('data-slot', "editable-input")
      return { nodes: [n1], update: () => {
        attr(n1, 'aria-label', state.placeholder)
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.editing))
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

export function defineEditableInput(tag = 'us-editable-input') {
  if (!customElements.get(tag)) customElements.define(tag, EditableInputElement)
}
