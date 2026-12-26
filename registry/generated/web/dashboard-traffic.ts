// Generated from registry/dashboard-traffic/dashboard-traffic.spec.mjs: edit the spec, then run `pnpm generate`.
// A traffic panel: visitors by day as stacked columns, beside a ranked list with tabs for pages, sources and countries whose bars ease to each list.
// <us-dashboard-traffic>: set `heading`, `subtitle`, `series`, `days`, `lists` as properties, listen for  (the event's detail).
import { createDashboardTraffic, type TrafficList, type ChartSeries, type ChartRow } from '@uispace/core/blocks/dashboard-traffic'
import { attr, keyed, text } from '@uispace/web/render'
import { defineColumnChart } from './column-chart'
import { defineBarList } from './bar-list'

export class DashboardTrafficElement extends HTMLElement {

  #controller = createDashboardTraffic({
    heading: undefined as unknown as string,
    subtitle: undefined,
    series: [] as ChartSeries[],
    days: [] as ChartRow[],
    lists: [] as TrafficList[],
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

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #series: ChartSeries[] = [] as ChartSeries[]
  get series(): ChartSeries[] { return this.#series }
  set series(value: ChartSeries[]) {
    this.#series = value
    this.#controller.setSeries(value)
  }

  #days: ChartRow[] = [] as ChartRow[]
  get days(): ChartRow[] { return this.#days }
  set days(value: ChartRow[]) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #lists: TrafficList[] = [] as TrafficList[]
  get lists(): TrafficList[] { return this.#lists }
  set lists(value: TrafficList[]) {
    this.#lists = value
    this.#controller.setLists(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineColumnChart()
    defineBarList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-traffic")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dashboard-traffic-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "dashboard-card")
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
    const n8 = document.createElement('b')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('span')
    n10.setAttribute('data-slot', "dashboard-note")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n7.append(n10)
    n4.append(n7)
    n3.append(n4)
    n2.append(n3)
    const n12 = document.createElement('us-column-chart') as any
    n2.append(n12)
    n1.append(n2)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "dashboard-card")
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "dashboard-tabs")
    n14.setAttribute('role', "tablist")
    n14.setAttribute('aria-label', "Top lists")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (t: any) => t.id, (t: any) => {
      const n16 = document.createElement('button')
      n16.setAttribute('type', "button")
      n16.setAttribute('role', "tab")
      n16.setAttribute('data-slot', "dashboard-tab")
      n16.addEventListener('click', () => controller.select(t.id))
      const n17 = document.createTextNode('')
      n16.append(n17)
      const update = (next: any) => {
        t = next
        attr(n16, 'data-id', t.id)
        attr(n16, 'aria-selected', t.active ? 'true' : 'false')
        attr(n16, 'tabindex', t.active ? 0 : -1)
        n17.data = text(t.label)
      }
      update(t)
      return { node: n16, update }
    })
    n14.append(n15)
    n13.append(n14)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "dashboard-tab-panel")
    n18.setAttribute('role', "tabpanel")
    const n19 = document.createElement('us-bar-list') as any
    n18.append(n19)
    n13.append(n18)
    n1.append(n13)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n6.data = text(state.heading)
      n9.data = text(state.visitors)
      n11.data = text(state.subtitle)
      if (n12.series !== (state.series)) n12.series = state.series
      if (n12.data !== (state.days)) n12.data = state.days
      if (n12.stacked !== (true)) n12.stacked = true
      if (n12.format !== ({ notation: 'compact' })) n12.format = { notation: 'compact' }
      n15list(state.tabs)
      attr(n18, 'aria-label', state.listLabel)
      if (n19.data !== (state.items)) n19.data = state.items
      if (n19.limit !== (6)) n19.limit = 6
      if (n19.valueLabel !== ('visitors')) n19.valueLabel = 'visitors'
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-traffic', controller: controller, agent: {'actions':{'select':'Switch the ranked list: pass the tab id (pages, sources or countries).'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardTraffic(tag = 'us-dashboard-traffic') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardTrafficElement)
}
