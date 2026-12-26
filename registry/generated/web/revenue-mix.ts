// Generated from registry/revenue-mix/revenue-mix.spec.mjs: edit the spec, then run `pnpm generate`.
// Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.
// <us-revenue-mix>: set `heading`, `subheading`, `views`, `current` as properties, listen for "viewchange" (the event's detail).
import { createRevenueMix, type MixView } from '@uispace/core/blocks/revenue-mix'
import { attr, text, toggle } from '@uispace/web/render'
import { defineNumberTicker } from './number-ticker'
import { definePillTabs } from './pill-tabs'
import { definePieChart } from './pie-chart'
import { defineColumnChart } from './column-chart'

export class RevenueMixElement extends HTMLElement {

  #controller = createRevenueMix({
    heading: undefined,
    subheading: undefined,
    views: [] as MixView[],
    current: undefined,
    onViewChange: (detail) => this.dispatchEvent(new CustomEvent('viewchange', { detail })),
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

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #views: MixView[] = [] as MixView[]
  get views(): MixView[] { return this.#views }
  set views(value: MixView[]) {
    this.#views = value
    this.#controller.setViews(value)
  }

  #current?: string
  get current(): string | undefined { return this.#current }
  set current(value: string | undefined) {
    this.#current = value
    this.#controller.setCurrent(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberTicker()
    definePillTabs()
    definePieChart()
    defineColumnChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "revenue-mix")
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
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "revenue-mix-bar")
    const n8 = document.createElement('p')
    const n9 = document.createElement('small')
    const n10 = document.createTextNode("Revenue this year")
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('b')
    const n12 = document.createElement('us-number-ticker') as any
    n11.append(n12)
    n8.append(n11)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "block-note")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n8.append(n13)
    n7.append(n8)
    const n15 = document.createElement('us-pill-tabs') as any
    n15.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.item.id) })
    n7.append(n15)
    n0.append(n7)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "revenue-mix-grid")
    const n17 = document.createElement('article')
    n17.setAttribute('data-slot', "block-panel")
    n17.setAttribute('data-panel', "share")
    const n18 = document.createElement('header')
    n18.setAttribute('data-slot', "block-panel-head")
    const n19 = document.createElement('h3')
    const n20 = document.createTextNode("Share")
    n19.append(n20)
    n18.append(n19)
    n17.append(n18)
    const n21 = document.createElement('us-pie-chart') as any
    n17.append(n21)
    n16.append(n17)
    const n22 = document.createElement('article')
    n22.setAttribute('data-slot', "block-panel")
    n22.setAttribute('data-panel', "monthly")
    const n23 = document.createElement('header')
    n23.setAttribute('data-slot', "block-panel-head")
    const n24 = document.createElement('h3')
    const n25 = document.createTextNode("By month")
    n24.append(n25)
    n23.append(n24)
    n22.append(n23)
    const n26 = document.createElement('us-column-chart') as any
    n22.append(n26)
    n16.append(n22)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.value !== (state.total)) n12.value = state.total
      if (n12.format !== (state.format)) n12.format = state.format
      n14.data = text(state.lead)
      if (n15.items !== (state.tabs)) n15.items = state.tabs
      if (n15.value !== (state.viewId)) n15.value = state.viewId
      if (n21.data !== (state.slices)) n21.data = state.slices
      if (n26.series !== (state.series)) n26.series = state.series
      if (n26.data !== (state.rows)) n26.data = state.rows
      if (n26.stacked !== (true)) n26.stacked = true
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'revenue-mix', controller: controller, agent: {'actions':{'pick':'Switch the view: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRevenueMix(tag = 'us-revenue-mix') {
  if (!customElements.get(tag)) customElements.define(tag, RevenueMixElement)
}
