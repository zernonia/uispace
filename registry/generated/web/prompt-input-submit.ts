// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Send, or Stop while `loading`.
// <us-prompt-input-submit>: a part of <us-prompt-input-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { PromptInputRootElement } from './prompt-input-root'

export class PromptInputSubmitElement extends HTMLElement {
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
    const n0 = document.createElement('button')
    n0.setAttribute('type', "submit")
    n0.setAttribute('data-slot', "prompt-input-send")
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.loading ? 'Stop' : 'Send')
      n0.toggleAttribute('disabled', Boolean(!state.loading && !state.canSend))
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

export function definePromptInputSubmit(tag = 'us-prompt-input-submit') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputSubmitElement)
}
