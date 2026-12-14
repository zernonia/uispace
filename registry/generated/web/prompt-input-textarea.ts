// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message: it grows as you write; Enter sends, Shift+Enter adds a line, pasted files attach.
// <us-prompt-input-textarea>: a part of <us-prompt-input-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { PromptInputRootElement } from './prompt-input-root'

export class PromptInputTextareaElement extends HTMLElement {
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
    const n0 = document.createElement('textarea')
    n0.setAttribute('data-slot', "prompt-input-field")
    n0.setAttribute('aria-label', "Message")
    const update = () => {
      state = controller.getState()
      attr(n0, 'placeholder', state.placeholder)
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

export function definePromptInputTextarea(tag = 'us-prompt-input-textarea') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputTextareaElement)
}
