// Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Letters churn through random glyphs and settle into the text, on show, on change and on hover.
// <uv-scramble-text>: set `text` as properties, listen for  (the event's detail).
import { createScrambleText } from '@uiverse/core/scramble-text'
import { attr, keyed, slotted, toggle } from '@uiverse/web/render'

export class ScrambleTextElement extends HTMLElement {

  #given?: Node[]
  #controller = createScrambleText({
    text: undefined as unknown as string,
  })
  #unsubscribe?: () => void

  #text: string = undefined as unknown as string
  get text(): string { return this.#text }
  set text(value: string) {
    this.#text = value
    this.#controller.setText(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "scramble-text")
    root = n0
    const n1 = document.createComment('each')
    const n1list = keyed(n1, (char: any) => char.key, (char: any) => {
      const n2 = document.createElement('span')
      n2.setAttribute('data-slot', "scramble-text-char")
      n2.setAttribute('aria-hidden', "true")
      const n3 = document.createTextNode('')
      n2.append(n3)
      const update = (next: any) => {
        char = next
        attr(n2, 'data-settled', char.settled ? '' : undefined)
        n3.data = String((char.char) ?? '')
      }
      update(char)
      return { node: n2, update }
    })
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.text)
      n1list(state.chars)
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

export function defineScrambleText(tag = 'uv-scramble-text') {
  if (!customElements.get(tag)) customElements.define(tag, ScrambleTextElement)
}
