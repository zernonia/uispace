// Generated from registry/timer/timer.spec.mjs: edit the spec, then run `pnpm generate`.
// A countdown with a draining ring, start, pause and reset, and a pulse when time is up.
// <us-timer>: set `duration` as properties, listen for "complete" (the event's detail).
import { createTimer } from '@uispace/core/timer'
import { attr, text } from '@uispace/web/render'

export class TimerElement extends HTMLElement {

  #controller = createTimer({
    duration: undefined as unknown as number,
    onComplete: (detail) => this.dispatchEvent(new CustomEvent('complete', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #duration: number = undefined as unknown as number
  get duration(): number { return this.#duration }
  set duration(value: number) {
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
    n0.setAttribute('data-slot', "timer")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "timer-face")
    n1.setAttribute('role', "timer")
    const n2 = document.createElement('span')
    n2.setAttribute('data-slot', "timer-ring")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "timer-text")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n1.append(n3)
    n0.append(n1)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "timer-actions")
    const n6 = document.createElement('button')
    n6.setAttribute('type', "button")
    n6.setAttribute('data-slot', "timer-toggle")
    n6.addEventListener('click', () => controller.toggle())
    const n7 = document.createTextNode('')
    n6.append(n7)
    n5.append(n6)
    const n8 = document.createElement('button')
    n8.setAttribute('type', "button")
    n8.setAttribute('data-slot', "timer-reset")
    n8.addEventListener('click', () => controller.reset())
    const n9 = document.createTextNode("Reset")
    n8.append(n9)
    n5.append(n8)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-running', state.running ? '' : undefined)
      attr(n0, 'data-done', state.done ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--timer-progress', text(state.progress))
      attr(n1, 'aria-label', state.label)
      n4.data = text(state.text)
      n7.data = text(state.running ? 'Pause' : 'Start')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'timer', controller: controller, agent: {'actions':{'toggle':'Start the countdown, or pause it.','reset':'Put the countdown back to the start.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTimer(tag = 'us-timer') {
  if (!customElements.get(tag)) customElements.define(tag, TimerElement)
}
