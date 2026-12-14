// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when a search finds nothing; its children replace the default message.
// <us-emoji-picker-empty>: a part of <us-emoji-picker-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EmojiPickerRootElement } from './emoji-picker-root'

export class EmojiPickerEmptyElement extends HTMLElement {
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
    const n0 = document.createComment('if')
    const n0show = toggle(n0, () => {
      const n1 = document.createElement('p')
      n1.setAttribute('data-slot', "emoji-picker-empty")
      const n2 = document.createElement('span')
      n2.style.display = 'contents'
      const n2given = slotted(given, 'default')
      const n2render = n2given.length ? () => n2given : undefined
      const n2fallback = n2render ? undefined : (() => {
        const n3 = document.createTextNode("No emoji for “")
        const n4 = document.createTextNode('')
        const n5 = document.createTextNode("”.")
        n2.append(n3, n4, n5)
        return () => {
          n4.data = text(state.q)
        }
      })()
      if (n2render) n2.append(...[n2render()].flat())
      n1.append(n2)
      return { nodes: [n1], update: () => {
        n2fallback?.()
      } }
    }, undefined)
    const update = () => {
      state = controller.getState()
      n0show(Boolean(state.none))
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

export function defineEmojiPickerEmpty(tag = 'us-emoji-picker-empty') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerEmptyElement)
}
