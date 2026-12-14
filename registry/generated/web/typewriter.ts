// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.
// <us-typewriter>: set `words` as properties, listen for  (the event's detail).
import { createTypewriter } from '@uispace/core/typewriter'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class TypewriterElement extends HTMLElement {

  #given?: Node[]
  #controller = createTypewriter({
    words: [] as string[],
  })
  #unsubscribe?: () => void

  #words: string[] = [] as string[]
  get words(): string[] { return this.#words }
  set words(value: string[]) {
    this.#words = value
    this.#controller.setWords(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "typewriter")
    root = n0
    const n1 = document.createElement('span')
    n1.setAttribute('data-slot', "typewriter-text")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "typewriter-caret")
    n3.setAttribute('aria-hidden', "true")
    n0.append(n3)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-typing', state.typing ? '' : undefined)
      n2.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'typewriter', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineTypewriter(tag = 'us-typewriter') {
  if (!customElements.get(tag)) customElements.define(tag, TypewriterElement)
}
