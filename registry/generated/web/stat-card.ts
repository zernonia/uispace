// Generated from registry/stat-card/stat-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A stat card: a figure, its change against the last period coloured by whether up is good, and a sparkline that draws itself in.
// <us-stat-card>: set `label`, `value`, `previous`, `format`, `currency`, `points`, `better`, `period` as properties, listen for  (the event's detail).
import { createStatCard } from '@uispace/core/stat-card'
import { attr, text } from '@uispace/web/render'

export class StatCardElement extends HTMLElement {

  #controller = createStatCard({
    label: undefined as unknown as string,
    value: undefined as unknown as number,
    previous: undefined,
    format: undefined,
    currency: undefined,
    points: undefined,
    better: undefined,
    period: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #label: string = undefined as unknown as string
  get label(): string { return this.#label }
  set label(value: string) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #value: number = undefined as unknown as number
  get value(): number { return this.#value }
  set value(value: number) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #previous?: number
  get previous(): number | undefined { return this.#previous }
  set previous(value: number | undefined) {
    this.#previous = value
    this.#controller.setPrevious(value)
  }

  #format?: 'number' | 'currency' | 'percent'
  get format(): 'number' | 'currency' | 'percent' | undefined { return this.#format }
  set format(value: 'number' | 'currency' | 'percent' | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #points?: number[]
  get points(): number[] | undefined { return this.#points }
  set points(value: number[] | undefined) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #better?: 'up' | 'down'
  get better(): 'up' | 'down' | undefined { return this.#better }
  set better(value: 'up' | 'down' | undefined) {
    this.#better = value
    this.#controller.setBetter(value)
  }

  #period?: string
  get period(): string | undefined { return this.#period }
  set period(value: string | undefined) {
    this.#period = value
    this.#controller.setPeriod(value)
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
    n0.setAttribute('data-slot', "stat-card")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('p')
    n1.setAttribute('data-slot', "stat-card-label")
    const n2 = document.createTextNode('')
    n1.append(n2)
    n0.append(n1)
    const n3 = document.createElement('p')
    n3.setAttribute('data-slot', "stat-card-value")
    const n4 = document.createTextNode('')
    n3.append(n4)
    n0.append(n3)
    const n5 = document.createElement('p')
    n5.setAttribute('data-slot', "stat-card-delta")
    const n6 = document.createElement('b')
    n6.setAttribute('aria-hidden', "true")
    const n7 = document.createTextNode('')
    n6.append(n7)
    n5.append(n6)
    const n8 = document.createElement('span')
    n8.setAttribute('aria-hidden', "true")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n5.append(n8)
    const n10 = document.createElement('span')
    n10.setAttribute('data-slot', "sr-only")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n5.append(n10)
    n0.append(n5)
    const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n12.setAttribute('data-slot', "stat-card-spark")
    n12.setAttribute('viewBox', "0 0 100 40")
    n12.setAttribute('preserveAspectRatio', "none")
    n12.setAttribute('aria-hidden', "true")
    const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n13.setAttribute('data-slot', "stat-card-area")
    n12.append(n13)
    const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n14.setAttribute('data-slot', "stat-card-line")
    n14.setAttribute('pathLength', "1")
    n12.append(n14)
    n0.append(n12)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'data-tone', state.tone)
      attr(n0, 'class', (this.className || undefined))
      n2.data = text(state.label)
      n4.data = text(state.display)
      attr(n5, 'data-dir', state.dir)
      n7.data = text(state.delta)
      n9.data = text(state.period)
      n11.data = text(state.deltaText)
      attr(n13, 'd', state.area)
      attr(n14, 'd', state.line)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'stat-card', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineStatCard(tag = 'us-stat-card') {
  if (!customElements.get(tag)) customElements.define(tag, StatCardElement)
}
