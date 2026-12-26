// Generated from registry/pro/particle-text/particle-text.spec.mjs: edit the spec, then run `pnpm generate`.
// A word drawn in WebGL particles that spring into place, scatter from the pointer, and fly into the next word when the text changes.
// <us-particle-text>: set `text`, `color` as properties, listen for  (the event's detail).
import { createParticleText } from '@uispace/pro/particle-text'
import { attr, text } from '@uispace/web/render'

export class ParticleTextElement extends HTMLElement {

  #controller = createParticleText({
    text: undefined as unknown as string,
    color: undefined,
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

  #color?: string
  get color(): string | undefined { return this.#color }
  set color(value: string | undefined) {
    this.#color = value
    this.#controller.setColor(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "particle-text")
    n0.setAttribute('role', "img")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "particle-text-canvas")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.text)
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'particle-text', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineParticleText(tag = 'us-particle-text') {
  if (!customElements.get(tag)) customElements.define(tag, ParticleTextElement)
}
