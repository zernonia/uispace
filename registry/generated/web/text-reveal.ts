// Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
// <uv-text-reveal>: set `text`, `by` as properties, listen for  (the event's detail).
import { createTextReveal } from '@uiverse/core/text-reveal'
import { attr, keyed, slotted, toggle } from '@uiverse/web/render'

export class TextRevealElement extends HTMLElement {

  #given?: Node[]
  #controller = createTextReveal({
    text: undefined as unknown as string,
    by: undefined,
  })
  #unsubscribe?: () => void

  #text: string = undefined as unknown as string
  get text(): string { return this.#text }
  set text(value: string) {
    this.#text = value
    this.#controller.setText(value)
  }

  #by?: 'word' | 'letter'
  get by(): 'word' | 'letter' | undefined { return this.#by }
  set by(value: 'word' | 'letter' | undefined) {
    this.#by = value
    this.#controller.setBy(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "text-reveal")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (part: any) => part.key, (part: any) => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "text-reveal-part")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createTextNode('')
      n2.append(n3)
      const update = (next: any) => {
        part = next
        n2.style.setProperty('--i', String((part.index) ?? ''))
        n3.data = String((part.text) ?? '')
      }
      update(part)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.text)
      n1list(state.parts)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineTextReveal(tag = 'uv-text-reveal') {
  if (!customElements.get(tag)) customElements.define(tag, TextRevealElement)
}
