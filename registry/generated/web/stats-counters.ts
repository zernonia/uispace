// Generated from registry/stats-counters/stats-counters.spec.mjs: edit the spec, then run `pnpm generate`.
// Big numbers that count up from zero when the section scrolls into view, each with a label.
// <us-stats-counters>: set `heading`, `subtitle`, `items` as properties, listen for  (the event's detail).
import { createStatsCounters, type Stat } from '@uispace/core/blocks/stats-counters'
import { attr, keyed, text } from '@uispace/web/render'

export class StatsCountersElement extends HTMLElement {

  #controller = createStatsCounters({
    heading: undefined,
    subtitle: undefined,
    items: [] as Stat[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #items: Stat[] = [] as Stat[]
  get items(): Stat[] { return this.#items }
  set items(value: Stat[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "stats-counters")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('dl')
    n6.setAttribute('data-slot', "stats-counters-list")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (s: any) => s.id, (s: any) => {
      const n8 = document.createElement('div')
      n8.setAttribute('data-slot', "stats-counters-item")
      const n9 = document.createElement('dt')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('dd')
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "sr-only")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('span')
      n14.setAttribute('aria-hidden', "true")
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      n8.append(n11)
      const update = (next: any) => {
        s = next
        n10.data = text(s.label)
        n13.data = text(s.final)
        n15.data = text(s.text)
      }
      update(s)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subtitle)
      n7list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'stats-counters', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineStatsCounters(tag = 'us-stats-counters') {
  if (!customElements.get(tag)) customElements.define(tag, StatsCountersElement)
}
