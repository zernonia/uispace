// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The attached files, as chips with a remove button; hidden while there are none.
// <us-prompt-input-attachments>: a part of <us-prompt-input-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { PromptInputRootElement } from './prompt-input-root'

export class PromptInputAttachmentsElement extends HTMLElement {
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
      const n1 = document.createElement('ul')
      n1.setAttribute('data-slot', "prompt-input-files")
      const n2 = document.createComment('each')
      const n2list = keyed(n2, (file: any) => file.id, (file: any) => {
        const n3 = document.createElement('li')
        n3.setAttribute('data-slot', "prompt-input-chip")
        const n4 = document.createElement('span')
        const n5 = document.createTextNode('')
        n4.append(n5)
        n3.append(n4)
        const n6 = document.createElement('button')
        n6.setAttribute('type', "button")
        n6.addEventListener('click', () => controller.detach(file.id))
        n3.append(n6)
        const update = (next: any) => {
          file = next
          n5.data = text(file.name)
          attr(n6, 'aria-label', 'Remove ' + file.name)
        }
        update(file)
        return { node: n3, update }
      })
      n1.append(n2)
      return { nodes: [n1], update: () => {
        n2list(state.files)
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.files.length > 0))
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

export function definePromptInputAttachments(tag = 'us-prompt-input-attachments') {
  if (!customElements.get(tag)) customElements.define(tag, PromptInputAttachmentsElement)
}
