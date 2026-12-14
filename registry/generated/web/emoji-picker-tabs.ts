// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The category tabs: one jumps to its category, and the marker follows your scroll.
// <us-emoji-picker-tabs>: a part of <us-emoji-picker-root>, which it shares the controller with.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EmojiPickerRootElement } from './emoji-picker-root'

export class EmojiPickerTabsElement extends HTMLElement {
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
    const n0 = document.createElement('nav')
    n0.setAttribute('data-slot', "emoji-picker-tabs")
    n0.setAttribute('aria-label', "Categories")
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (t: any) => t.id, (t: any) => {
      const n2 = document.createElement('button')
      n2.setAttribute('type', "button")
      n2.setAttribute('data-slot', "emoji-picker-tab")
      n2.addEventListener('click', () => controller.go(t.id))
      const n3 = document.createTextNode('')
      n2.append(n3)
      const update = (next: any) => {
        t = next
        attr(n2, 'aria-label', t.label)
        attr(n2, 'title', t.label)
        attr(n2, 'aria-current', t.on ? 'true' : undefined)
        n3.data = text(t.icon)
      }
      update(t)
      return { node: n2, update }
    })
    n0.append(n1)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "emoji-picker-marker")
    n4.setAttribute('aria-hidden', "true")
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      n1list(state.tabs)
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

export function defineEmojiPickerTabs(tag = 'us-emoji-picker-tabs') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerTabsElement)
}
