// Generated from registry/confetti/confetti.spec.mjs: edit the spec, then run `pnpm generate`.
// Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.
// <us-confetti>: set `colors` as properties, listen for  (the event's detail); children fill the content.
import { createConfetti } from '@uispace/core/confetti'
import { attr, slotted } from '@uispace/web/render'

export class ConfettiElement extends HTMLElement {

  #given?: Node[]
  #controller = createConfetti({
    colors: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #colors?: string[]
  get colors(): string[] | undefined { return this.#colors }
  set colors(value: string[] | undefined) {
    this.#colors = value
    this.#controller.setColors(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let root!: HTMLElement
    const n0 = document.createElement('span')
    n0.setAttribute('data-slot', "confetti")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('canvas')
    n1.setAttribute('data-slot', "confetti-canvas")
    n1.setAttribute('hidden', "")
    n1.setAttribute('aria-hidden', "true")
    n0.append(n1)
    const n2 = document.createElement('span')
    n2.style.display = 'contents'
    const n2given = slotted(given, 'default')
    const n2render = n2given.length ? () => n2given : undefined
    if (!n2render) (() => {

      n2.append()
      return () => {
      }
    })()
    if (n2render) n2.append(...[n2render()].flat())
    n0.append(n2)
    const update = () => {
      attr(n0, 'class', (this.className || undefined))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'confetti', controller: controller, agent: {'actions':{'burst':'Fire a burst of confetti from the centre.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineConfetti(tag = 'us-confetti') {
  if (!customElements.get(tag)) customElements.define(tag, ConfettiElement)
}
