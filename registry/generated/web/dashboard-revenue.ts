// Generated from registry/dashboard-revenue/dashboard-revenue.spec.mjs: edit the spec, then run `pnpm generate`.
// A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.
// <us-dashboard-revenue>: set `heading`, `series`, `ranges`, `range`, `currency` as properties, listen for "rangechange" (the event's detail).
import { createDashboardRevenue, type RevenueRange, type ChartSeries } from '@uispace/core/blocks/dashboard-revenue'
import { attr, keyed, text } from '@uispace/web/render'
import { defineAreaChart } from './area-chart'
import { definePieChart } from './pie-chart'

export class DashboardRevenueElement extends HTMLElement {

  #controller = createDashboardRevenue({
    heading: undefined as unknown as string,
    series: [] as ChartSeries[],
    ranges: [] as RevenueRange[],
    range: undefined,
    currency: undefined,
    onRangeChange: (detail) => this.dispatchEvent(new CustomEvent('rangechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #series: ChartSeries[] = [] as ChartSeries[]
  get series(): ChartSeries[] { return this.#series }
  set series(value: ChartSeries[]) {
    this.#series = value
    this.#controller.setSeries(value)
  }

  #ranges: RevenueRange[] = [] as RevenueRange[]
  get ranges(): RevenueRange[] { return this.#ranges }
  set ranges(value: RevenueRange[]) {
    this.#ranges = value
    this.#controller.setRanges(value)
  }

  #range?: string
  get range(): string | undefined { return this.#range }
  set range(value: string | undefined) {
    this.#range = value
    this.#controller.setRange(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAreaChart()
    definePieChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-revenue")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dashboard-revenue-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "dashboard-card")
    n2.setAttribute('data-wide', "")
    const n3 = document.createElement('header')
    n3.setAttribute('data-slot', "dashboard-card-head")
    const n4 = document.createElement('div')
    const n5 = document.createElement('h2')
    n5.setAttribute('data-slot', "dashboard-heading")
    const n6 = document.createTextNode('')
    n5.append(n6)
    n4.append(n5)
    const n7 = document.createElement('p')
    n7.setAttribute('data-slot', "dashboard-total")
    const n8 = document.createElement('span')
    n8.setAttribute('data-slot', "sr-only")
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('b')
    n10.setAttribute('aria-hidden', "true")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n7.append(n10)
    const n12 = document.createElement('span')
    n12.setAttribute('data-slot', "dashboard-delta")
    const n13 = document.createElement('span')
    n13.setAttribute('aria-hidden', "true")
    const n14 = document.createTextNode('')
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('span')
    n15.setAttribute('data-slot', "sr-only")
    const n16 = document.createTextNode('')
    n15.append(n16)
    n12.append(n15)
    n7.append(n12)
    n4.append(n7)
    n3.append(n4)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "dashboard-ranges")
    n17.setAttribute('role', "group")
    n17.setAttribute('aria-label', "Range")
    const n18 = document.createComment('each')
    const n18list = keyed(n18, (t: any) => t.id, (t: any) => {
      const n19 = document.createElement('button')
      n19.setAttribute('type', "button")
      n19.setAttribute('data-slot', "dashboard-range")
      n19.addEventListener('click', () => controller.select(t.id))
      const n20 = document.createTextNode('')
      n19.append(n20)
      const update = (next: any) => {
        t = next
        attr(n19, 'aria-pressed', t.active ? 'true' : 'false')
        n20.data = text(t.label)
      }
      update(t)
      return { node: n19, update }
    })
    n17.append(n18)
    n3.append(n17)
    n2.append(n3)
    const n21 = document.createElement('us-area-chart') as any
    n2.append(n21)
    n1.append(n2)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "dashboard-card")
    const n23 = document.createElement('header')
    n23.setAttribute('data-slot', "dashboard-card-head")
    const n24 = document.createElement('div')
    const n25 = document.createElement('h3')
    n25.setAttribute('data-slot', "dashboard-subheading")
    const n26 = document.createTextNode("Breakdown")
    n25.append(n26)
    n24.append(n25)
    const n27 = document.createElement('p')
    n27.setAttribute('data-slot', "dashboard-note")
    const n28 = document.createTextNode('')
    n27.append(n28)
    n24.append(n27)
    n23.append(n24)
    n22.append(n23)
    const n29 = document.createElement('us-pie-chart') as any
    n22.append(n29)
    n1.append(n22)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n6.data = text(state.heading)
      n9.data = text(state.final)
      n11.data = text(state.total)
      attr(n12, 'data-up', state.up ? '' : undefined)
      n14.data = text(state.delta)
      n16.data = text(state.deltaLabel)
      n18list(state.tabs)
      if (n21.series !== (state.series)) n21.series = state.series
      if (n21.data !== (state.rows)) n21.data = state.rows
      if (n21.stacked !== (true)) n21.stacked = true
      if (n21.format !== ({ notation: 'compact' })) n21.format = { notation: 'compact' }
      n28.data = text(state.period)
      if (n29.data !== (state.breakdown)) n29.data = state.breakdown
      if (n29.format !== ({ style: 'currency', currency: 'USD', notation: 'compact' })) n29.format = { style: 'currency', currency: 'USD', notation: 'compact' }
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-revenue', controller: controller, agent: {'actions':{'select':'Switch the time range: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardRevenue(tag = 'us-dashboard-revenue') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardRevenueElement)
}
