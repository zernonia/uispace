// Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
// <us-text-reveal>: set `text`, `by` as properties, listen for  (the event's detail).
import { createTextReveal } from '@uispace/core/text-reveal'
import { attr, keyed, text } from '@uispace/web/render'

export class TextRevealElement extends HTMLElement {

  #controller = createTextReveal({
    text: undefined as unknown as string,
    by: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "text-reveal")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "sr-only")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (part: any) => part.key, (part: any) => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "text-reveal-part")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createTextNode('')
      n4.append(n5)
      const update = (next: any) => {
        part = next
        attr(n4, 'data-space', part.space ? '' : undefined)
        n4.style.setProperty('--i', text(part.index))
        n5.data = text(part.text)
      }
      update(part)
      return { node: n4, update }
    })
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.text)
      n3list(state.parts)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'text-reveal', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTextReveal(tag = 'us-text-reveal') {
  if (!customElements.get(tag)) customElements.define(tag, TextRevealElement)
}
