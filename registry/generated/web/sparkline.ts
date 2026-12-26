// Generated from registry/sparkline/sparkline.spec.mjs: edit the spec, then run `pnpm generate`.
// A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.
// <us-sparkline>: set `data`, `label`, `tone`, `format` as properties, listen for  (the event's detail).
import { createSparkline } from '@uispace/core/sparkline'
import { attr, text } from '@uispace/web/render'

export class SparklineElement extends HTMLElement {

  #controller = createSparkline({
    data: [] as number[],
    label: undefined,
    tone: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: number[] = [] as number[]
  get data(): number[] { return this.#data }
  set data(value: number[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #tone?: 'auto' | 'neutral' | 'up' | 'down'
  get tone(): 'auto' | 'neutral' | 'up' | 'down' | undefined { return this.#tone }
  set tone(value: 'auto' | 'neutral' | 'up' | 'down' | undefined) {
    this.#tone = value
    this.#controller.setTone(value)
  }

  #format?: Intl.NumberFormatOptions
  get format(): Intl.NumberFormatOptions | undefined { return this.#format }
  set format(value: Intl.NumberFormatOptions | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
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
    n0.setAttribute('data-slot', "sparkline")
    n0.setAttribute('role', "img")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n1.setAttribute('data-slot', "sparkline-svg")
    n1.setAttribute('viewBox', "0 0 100 32")
    n1.setAttribute('preserveAspectRatio', "none")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n2.setAttribute('data-slot', "sparkline-area")
    n1.append(n2)
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n3.setAttribute('data-slot', "sparkline-line")
    n1.append(n3)
    n0.append(n1)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "sparkline-dot")
    n4.setAttribute('aria-hidden', "true")
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.aria)
      attr(n0, 'data-tone', state.tone)
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'd', state.area)
      attr(n3, 'd', state.line)
      n4.style.setProperty('--x', text(state.dotX))
      n4.style.setProperty('--y', text(state.dotY))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sparkline', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSparkline(tag = 'us-sparkline') {
  if (!customElements.get(tag)) customElements.define(tag, SparklineElement)
}
