// Generated from registry/stats-cards/stats-cards.spec.mjs: edit the spec, then run `pnpm generate`.
// Stat cards whose numbers count up as they come into view, with a sparkline that draws itself and the change in a coloured pill.
// <us-stats-cards>: set `heading`, `items` as properties, listen for  (the event's detail).
import { createStatsCards, type StatCard } from '@uispace/core/blocks/stats-cards'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class StatsCardsElement extends HTMLElement {

  #controller = createStatsCards({
    heading: undefined,
    items: [] as StatCard[],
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

  #items: StatCard[] = [] as StatCard[]
  get items(): StatCard[] { return this.#items }
  set items(value: StatCard[]) {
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
    n0.setAttribute('data-slot', "stats-cards")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
      } }
    }, undefined)
    n0.append(n1)
    const n5 = document.createElement('ul')
    n5.setAttribute('data-slot', "stats-cards-list")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (c: any) => c.id, (c: any) => {
      const n7 = document.createElement('li')
      n7.setAttribute('data-slot', "stats-cards-card")
      const n8 = document.createElement('p')
      n8.setAttribute('data-slot', "stats-cards-label")
      const n9 = document.createTextNode('')
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createElement('p')
      n10.setAttribute('data-slot', "stats-cards-value")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "sr-only")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('span')
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      n7.append(n10)
      const n15 = document.createElement('p')
      n15.setAttribute('data-slot', "stats-cards-delta")
      const n16 = document.createElement('span')
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "sr-only")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      n7.append(n15)
      const n20 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n20.setAttribute('data-slot', "stats-cards-spark")
      n20.setAttribute('viewBox', "0 0 100 32")
      n20.setAttribute('preserveAspectRatio', "none")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n21.setAttribute('data-slot', "stats-cards-area")
      n20.append(n21)
      const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n22.setAttribute('data-slot', "stats-cards-line")
      n20.append(n22)
      n7.append(n20)
      const update = (next: any) => {
        c = next
        n7.style.setProperty('--i', text(c.index))
        n9.data = text(c.label)
        n12.data = text(c.final)
        n14.data = text(c.text)
        attr(n15, 'data-up', c.up ? '' : undefined)
        n17.data = text(c.delta)
        n19.data = text(c.deltaLabel)
        attr(n21, 'd', c.area)
        attr(n22, 'd', c.path)
      }
      update(c)
      return { node: n7, update }
    })
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n6list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'stats-cards', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineStatsCards(tag = 'us-stats-cards') {
  if (!customElements.get(tag)) customElements.define(tag, StatsCardsElement)
}
