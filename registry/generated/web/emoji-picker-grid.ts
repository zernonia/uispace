// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.
// <us-emoji-picker-grid>: a part of <us-emoji-picker-root>, which it shares the controller with; children fill the content.
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'
import type { EmojiPickerRootElement } from './emoji-picker-root'

export class EmojiPickerGridElement extends HTMLElement {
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
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "emoji-picker-grid")
    n0.setAttribute('role', "group")
    n0.setAttribute('aria-label', "Emoji")
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (s: any) => s.id, (s: any) => {
      const n2 = document.createElement('section')
      n2.setAttribute('data-slot', "emoji-picker-section")
      const n3 = document.createElement('h4')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('div')
      n5.setAttribute('data-slot', "emoji-picker-items")
      const n6 = document.createComment('each')
      const n6list = keyed(n6, (x: any) => x.id, (x: any) => {
        const n7 = document.createElement('button')
        n7.setAttribute('type', "button")
        n7.setAttribute('data-slot', "emoji-picker-emoji")
        n7.addEventListener('pointerenter', () => controller.hover(x.id))
        n7.addEventListener('focus', () => controller.hover(x.id))
        n7.addEventListener('click', () => controller.pick(x.id))
        const n8 = document.createTextNode('')
        n7.append(n8)
        const update = (next: any) => {
          x = next
          attr(n7, 'aria-label', x.n)
          attr(n7, 'tabindex', x.on ? 0 : -1)
          attr(n7, 'data-active', x.on ? '' : undefined)
          attr(n7, 'data-picked', x.picked ? '' : undefined)
          n8.data = text(x.e)
        }
        update(x)
        return { node: n7, update }
      })
      n5.append(n6)
      n2.append(n5)
      const update = (next: any) => {
        s = next
        attr(n2, 'data-section', s.id)
        n4.data = text(s.label)
        n6list(s.items)
      }
      update(s)
      return { node: n2, update }
    })
    n0.append(n1)
    const n9 = document.createElement('span')
    n9.style.display = 'contents'
    const n9given = slotted(given, 'default')
    const n9render = n9given.length ? () => n9given : undefined
    const n9fallback = n9render ? undefined : (() => {

      n9.append()
      return () => {
      }
    })()
    if (n9render) n9.append(...[n9render()].flat())
    n0.append(n9)
    const update = () => {
      state = controller.getState()
      n1list(state.sections)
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

export function defineEmojiPickerGrid(tag = 'us-emoji-picker-grid') {
  if (!customElements.get(tag)) customElements.define(tag, EmojiPickerGridElement)
}
