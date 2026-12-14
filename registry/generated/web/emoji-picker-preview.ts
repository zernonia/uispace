// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji under the pointer or focus, and its name.
// <us-emoji-picker-preview>: a part of <us-emoji-picker-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EmojiPickerRootElement } from './emoji-picker-root'

export class EmojiPickerPreviewElement extends HTMLElement {
  #given?: Node[]
  #unsubscribe?: () => void

  connectedCallback() {
    if (this.#unsubscribe) return
    // The controller lives on the root around this part (once the root is defined).
    const controller = this.closest<EmojiPickerRootElement>('us-emoji-picker-root')?.controller
    if (!controller) return
    // Lays out as if only its content were there, like the other frameworks' parts.
    this.style.display = 'contents'
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    const n0 = document.createElement('footer')
    n0.setAttribute('data-slot', "emoji-picker-preview")
    n0.setAttribute('aria-live', "polite")
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "emoji-picker-preview-emoji")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "emoji-picker-preview-name")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      n2.data = text(state.preview)
      n4.data = text(state.previewName)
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

export function defineEmojiPickerPreview(tag = 'us-emoji-picker-preview') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerPreviewElement)
}
