// Generated from registry/streaming-message/streaming-message.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI answer that writes itself in, word by word, as real markdown at a steady pace. Then copy it, rate it, try again, or go back to the last answer.
// <us-streaming-message>: set `answers`, `index`, `streaming`, `speed`, `writeIn` as properties, listen for "retry", "rate", "answerchange" (the event's detail).
import { createStreamingMessage } from '@uispace/core/streaming-message'
import { attr, text, toggle } from '@uispace/web/render'

export class StreamingMessageElement extends HTMLElement {

  #controller = createStreamingMessage({
    answers: [] as string[],
    index: undefined,
    streaming: undefined,
    speed: undefined,
    writeIn: undefined,
    onRetry: (detail) => this.dispatchEvent(new CustomEvent('retry', { detail })),
    onRate: (detail) => this.dispatchEvent(new CustomEvent('rate', { detail })),
    onAnswerChange: (detail) => this.dispatchEvent(new CustomEvent('answerchange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #answers: string[] = [] as string[]
  get answers(): string[] { return this.#answers }
  set answers(value: string[]) {
    this.#answers = value
    this.#controller.setAnswers(value)
  }

  #index?: number
  get index(): number | undefined { return this.#index }
  set index(value: number | undefined) {
    this.#index = value
    this.#controller.setIndex(value)
  }

  #streaming?: boolean
  get streaming(): boolean | undefined { return this.#streaming }
  set streaming(value: boolean | undefined) {
    this.#streaming = value
    this.#controller.setStreaming(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
  }

  #writeIn?: boolean
  get writeIn(): boolean | undefined { return this.#writeIn }
  set writeIn(value: boolean | undefined) {
    this.#writeIn = value
    this.#controller.setWriteIn(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('article')
    n0.setAttribute('data-slot', "streaming-message")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "streaming-message-text")
    n0.append(n1)
    const n2 = document.createElement('footer')
    n2.setAttribute('data-slot', "streaming-message-actions")
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "streaming-message-turn")
      const n5 = document.createElement('button')
      n5.setAttribute('type', "button")
      n5.setAttribute('data-icon', "back")
      n5.setAttribute('aria-label', "Previous answer")
      n5.addEventListener('click', () => controller.turn(-1))
      n4.append(n5)
      const n6 = document.createElement('span')
      n6.setAttribute('aria-live', "polite")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n4.append(n6)
      const n8 = document.createElement('button')
      n8.setAttribute('type', "button")
      n8.setAttribute('data-icon', "on")
      n8.setAttribute('aria-label', "Next answer")
      n8.addEventListener('click', () => controller.turn(1))
      n4.append(n8)
      return { nodes: [n4], update: () => {
        n5.toggleAttribute('disabled', Boolean(state.first))
        n7.data = text(state.place)
        n8.toggleAttribute('disabled', Boolean(state.last))
      } }
    }, undefined)
    n2.append(n3)
    const n9 = document.createElement('button')
    n9.setAttribute('type', "button")
    n9.addEventListener('click', () => controller.copy())
    n2.append(n9)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-icon', "up")
    n10.setAttribute('aria-label', "Good answer")
    n10.addEventListener('click', () => controller.rate('up'))
    n2.append(n10)
    const n11 = document.createElement('button')
    n11.setAttribute('type', "button")
    n11.setAttribute('data-icon', "down")
    n11.setAttribute('aria-label', "Bad answer")
    n11.addEventListener('click', () => controller.rate('down'))
    n2.append(n11)
    const n12 = document.createElement('button')
    n12.setAttribute('type', "button")
    n12.setAttribute('data-icon', "retry")
    n12.setAttribute('aria-label', "Try again")
    n12.addEventListener('click', () => controller.retry())
    n2.append(n12)
    n0.append(n2)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-busy', state.busy ? '' : undefined)
      attr(n0, 'aria-busy', state.busy ? 'true' : 'false')
      attr(n0, 'class', (this.className || undefined))
      n2.toggleAttribute('inert', Boolean(state.busy ? true : undefined))
      n3show(Boolean(state.many))
      attr(n9, 'data-icon', state.copied ? 'done' : 'copy')
      attr(n9, 'aria-label', state.copied ? 'Copied' : 'Copy')
      attr(n10, 'aria-pressed', state.up ? 'true' : 'false')
      attr(n11, 'aria-pressed', state.down ? 'true' : 'false')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'streaming-message', controller: controller, agent: {'actions':{'copy':'Copy the answer.','retry':'Ask for another answer.','rate':'Rate the answer: pass \'up\' or \'down\'.','turn':'Show the answer before (-1) or after (1).','skip':'Show the rest at once.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineStreamingMessage(tag = 'us-streaming-message') {
  if (!customElements.get(tag)) customElements.define(tag, StreamingMessageElement)
}
