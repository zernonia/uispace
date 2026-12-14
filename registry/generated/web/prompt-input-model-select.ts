// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The model picker, when `models` are given.
// <us-prompt-input-model-select>: a part of <us-prompt-input-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { PromptInputRootElement } from './prompt-input-root'

export class PromptInputModelSelectElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<PromptInputRootElement>('us-prompt-input-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createComment('if')
    const n0show = toggle(n0, () => {
      const n1 = document.createElement('select')
      n1.setAttribute('data-slot', "prompt-input-model")
      n1.setAttribute('aria-label', "Model")
      const n2 = document.createComment('each')
      const n2list = keyed(n2, (m: any) => m.id, (m: any) => {
        const n3 = document.createElement('option')
        const n4 = document.createTextNode('')
        n3.append(n4)
        const update = (next: any) => {
          m = next
          attr(n3, 'value', m.id)
          n4.data = text(m.label)
        }
        update(m)
        return { node: n3, update }
      })
      n1.append(n2)
      return { nodes: [n1], update: () => {
        n2list(state.models)
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.models.length > 0))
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

export function definePromptInputModelSelect(tag = 'us-prompt-input-model-select') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputModelSelectElement)
}
