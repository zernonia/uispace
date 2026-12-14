// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts editing, shown while not editing. Its children are its label.
// <us-editable-edit>: a part of <us-editable-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EditableRootElement } from './editable-root'

export class EditableEditElement extends HTMLElement {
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
      const n1 = document.createElement('button')
      n1.setAttribute('type', "button")
      n1.setAttribute('data-slot', "editable-edit")
      n1.addEventListener('click', () => controller.edit())
      const n2 = document.createElement('span')
      n2.style.display = 'contents'
      const n2given = slotted(given, 'default')
      const n2render = n2given.length ? () => n2given : undefined
      const n2fallback = n2render ? undefined : (() => {
        const n3 = document.createTextNode("Edit")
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
      n0show(Boolean(!state.editing))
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

export function defineEditableEdit(tag = 'us-editable-edit') {
  if (!customElements.get(tag)) customElements.define(tag, EditableEditElement)
}
