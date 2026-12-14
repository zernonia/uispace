// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The search field: typing filters every category; Down moves into the grid, Enter picks the first match.
// <us-emoji-picker-search>: a part of <us-emoji-picker-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EmojiPickerRootElement } from './emoji-picker-root'

export class EmojiPickerSearchElement extends HTMLElement {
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
    const n0 = document.createElement('input')
    n0.setAttribute('type', "search")
    n0.setAttribute('data-slot', "emoji-picker-search")
    n0.setAttribute('autocomplete', "off")
    const update = () => {
      state = controller.getState()
      attr(n0, 'placeholder', state.placeholder)
      attr(n0, 'aria-label', state.placeholder)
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

export function defineEmojiPickerSearch(tag = 'us-emoji-picker-search') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerSearchElement)
}
