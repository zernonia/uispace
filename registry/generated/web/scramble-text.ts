// Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Letters churn through random glyphs and settle into the text, on show, on change and on hover.
// <us-scramble-text>: set `text` as properties, listen for  (the event's detail).
import { createScrambleText } from '@uispace/core/scramble-text'
import { attr, keyed, text } from '@uispace/web/render'

export class ScrambleTextElement extends HTMLElement {

  #controller = createScrambleText({
    text: undefined as unknown as string,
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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "scramble-text")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "sr-only")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (char: any) => char.key, (char: any) => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "scramble-text-char")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createTextNode('')
      n4.append(n5)
      const update = (next: any) => {
        char = next
        attr(n4, 'data-settled', char.settled ? '' : undefined)
        n5.data = text(char.char)
      }
      update(char)
      return { node: n4, update }
    })
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.text)
      n3list(state.chars)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'scramble-text', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineScrambleText(tag = 'us-scramble-text') {
  if (!customElements.get(tag)) customElements.define(tag, ScrambleTextElement)
}
