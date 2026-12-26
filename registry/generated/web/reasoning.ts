// Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.
// <us-reasoning>: set `text`, `streaming`, `duration` as properties, listen for  (the event's detail).
import { createReasoning } from '@uispace/core/reasoning'
import { attr, text } from '@uispace/web/render'

export class ReasoningElement extends HTMLElement {

  #controller = createReasoning({
    text: undefined as unknown as string,
    streaming: undefined,
    duration: undefined,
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

  #streaming?: boolean
  get streaming(): boolean | undefined { return this.#streaming }
  set streaming(value: boolean | undefined) {
    this.#streaming = value
    this.#controller.setStreaming(value)
  }

  #duration?: number
  get duration(): number | undefined { return this.#duration }
  set duration(value: number | undefined) {
    this.#duration = value
    this.#controller.setDuration(value)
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
    n0.setAttribute('data-slot', "reasoning")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('button')
    n1.setAttribute('type', "button")
    n1.setAttribute('data-slot', "reasoning-trigger")
    n1.addEventListener('click', () => controller.toggle())
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "reasoning-icon")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "reasoning-label")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n1.append(n3)
    const n5 = document.createElement('span')
    n5.setAttribute('data-slot', "reasoning-caret")
    n5.setAttribute('aria-hidden', "true")
    n1.append(n5)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "reasoning-panel")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "reasoning-content")
    const n8 = document.createElement('p')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-open', state.open ? '' : undefined)
      attr(n0, 'data-streaming', state.streaming ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-expanded', state.open ? 'true' : 'false')
      n4.data = text(state.label)
      n9.data = text(state.text)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'reasoning', controller: controller, agent: {'actions':{'toggle':'Unfold the thinking, or fold it away.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineReasoning(tag = 'us-reasoning') {
  if (!customElements.get(tag)) customElements.define(tag, ReasoningElement)
}
