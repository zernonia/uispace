// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser.
// <us-prompt-input-attach>: a part of <us-prompt-input-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { PromptInputRootElement } from './prompt-input-root'

export class PromptInputAttachElement extends HTMLElement {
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
    n0.setAttribute('type', "button")
    n0.setAttribute('data-slot', "prompt-input-attach")
    n0.setAttribute('aria-label', "Attach files")
    n0.addEventListener('click', () => controller.browse())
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

export function definePromptInputAttach(tag = 'us-prompt-input-attach') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputAttachElement)
}
