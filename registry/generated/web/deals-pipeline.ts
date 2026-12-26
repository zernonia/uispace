// Generated from registry/deals-pipeline/deals-pipeline.spec.mjs: edit the spec, then run `pnpm generate`.
// Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.
// <us-deals-pipeline>: set `heading`, `subheading`, `deals`, `currency` as properties, listen for "filter" (the event's detail).
import { createDealsPipeline, type Deal } from '@uispace/core/blocks/deals-pipeline'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineNativeSelect } from './native-select'
import { defineScatterChart } from './scatter-chart'
import { defineDataTable } from './data-table'

export class DealsPipelineElement extends HTMLElement {

  #controller = createDealsPipeline({
    heading: undefined,
    subheading: undefined,
    deals: [] as Deal[],
    currency: undefined,
    onFilter: (detail) => this.dispatchEvent(new CustomEvent('filter', { detail })),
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

  #deals: Deal[] = [] as Deal[]
  get deals(): Deal[] { return this.#deals }
  set deals(value: Deal[]) {
    this.#deals = value
    this.#controller.setDeals(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNativeSelect()
    defineScatterChart()
    defineDataTable()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "deals-pipeline")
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
    n7.setAttribute('data-slot', "deals-pipeline-bar")
    const n8 = document.createElement('dl')
    n8.setAttribute('data-slot', "block-figures")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (f: any) => f.id, (f: any) => {
      const n10 = document.createElement('div')
      const n11 = document.createElement('dt')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('dd')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      const update = (next: any) => {
        f = next
        n12.data = text(f.label)
        n14.data = text(f.value)
      }
      update(f)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n15 = document.createElement('us-native-select') as any
    n15.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.filter($event.value) })
    n7.append(n15)
    n0.append(n7)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "deals-pipeline-grid")
    const n17 = document.createElement('article')
    n17.setAttribute('data-slot', "block-panel")
    n17.setAttribute('data-panel', "scatter")
    const n18 = document.createElement('header')
    n18.setAttribute('data-slot', "block-panel-head")
    const n19 = document.createElement('h3')
    const n20 = document.createTextNode("Value by days open")
    n19.append(n20)
    n18.append(n19)
    n17.append(n18)
    const n21 = document.createElement('us-scatter-chart') as any
    n21.xLabel = "Days open"
    n21.yLabel = "Value"
    n17.append(n21)
    n16.append(n17)
    const n22 = document.createElement('article')
    n22.setAttribute('data-slot', "block-panel")
    n22.setAttribute('data-panel', "top")
    const n23 = document.createElement('header')
    n23.setAttribute('data-slot', "block-panel-head")
    const n24 = document.createElement('h3')
    const n25 = document.createTextNode("Biggest deals")
    n24.append(n25)
    n23.append(n24)
    n22.append(n23)
    const n26 = document.createElement('us-data-table') as any
    n22.append(n26)
    n16.append(n22)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n9list(state.figures)
      if (n15.options !== (state.options)) n15.options = state.options
      if (n15.value !== (state.owner)) n15.value = state.owner
      if (n21.series !== (state.series)) n21.series = state.series
      if (n21.points !== (state.points)) n21.points = state.points
      if (n26.columns !== (state.columns)) n26.columns = state.columns
      if (n26.rows !== (state.rows)) n26.rows = state.rows
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'deals-pipeline', controller: controller, agent: {'actions':{'filter':'Show one owner’s deals: pass the owner as on the filter.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDealsPipeline(tag = 'us-deals-pipeline') {
  if (!customElements.get(tag)) customElements.define(tag, DealsPipelineElement)
}
