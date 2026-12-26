// Generated from registry/analytics-map/analytics-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Live visitors on a dot map of the world, with headline figures, the top countries and the split by device; while live, a visitor arrives every few seconds and lights up where they are.
// <us-analytics-map>: set `heading`, `subheading`, `geo`, `visitors`, `countries`, `devices`, `figures`, `live` as properties, listen for "visit" (the event's detail).
import { createAnalyticsMap, type MapPoint, type GeoInput, type BarListItem, type DonutDatum, type VisitorFigure } from '@uispace/maps/blocks/analytics-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineStatCard } from './stat-card'
import { defineDotMap } from './dot-map'
import { defineBarList } from './bar-list'
import { defineDonutChart } from './donut-chart'

export class AnalyticsMapElement extends HTMLElement {

  #controller = createAnalyticsMap({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    visitors: [] as MapPoint[],
    countries: undefined,
    devices: undefined,
    figures: undefined,
    live: undefined,
    onVisit: (detail) => this.dispatchEvent(new CustomEvent('visit', { detail })),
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

  #geo: GeoInput = undefined as unknown as GeoInput
  get geo(): GeoInput { return this.#geo }
  set geo(value: GeoInput) {
    this.#geo = value
    this.#controller.setGeo(value)
  }

  #visitors: MapPoint[] = [] as MapPoint[]
  get visitors(): MapPoint[] { return this.#visitors }
  set visitors(value: MapPoint[]) {
    this.#visitors = value
    this.#controller.setVisitors(value)
  }

  #countries?: BarListItem[]
  get countries(): BarListItem[] | undefined { return this.#countries }
  set countries(value: BarListItem[] | undefined) {
    this.#countries = value
    this.#controller.setCountries(value)
  }

  #devices?: DonutDatum[]
  get devices(): DonutDatum[] | undefined { return this.#devices }
  set devices(value: DonutDatum[] | undefined) {
    this.#devices = value
    this.#controller.setDevices(value)
  }

  #figures?: VisitorFigure[]
  get figures(): VisitorFigure[] | undefined { return this.#figures }
  set figures(value: VisitorFigure[] | undefined) {
    this.#figures = value
    this.#controller.setFigures(value)
  }

  #live?: boolean
  get live(): boolean | undefined { return this.#live }
  set live(value: boolean | undefined) {
    this.#live = value
    this.#controller.setLive(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineStatCard()
    defineDotMap()
    defineBarList()
    defineDonutChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "analytics-map")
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
    const n7 = document.createElement('ul')
    n7.setAttribute('data-slot', "analytics-map-figures")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (f: any) => f.id, (f: any) => {
      const n9 = document.createElement('li')
      const n10 = document.createElement('us-stat-card') as any
      n10.period = "yesterday"
      n9.append(n10)
      const update = (next: any) => {
        f = next
        if (n10.label !== (f.label)) n10.label = f.label
        if (n10.value !== (f.value)) n10.value = f.value
        if (n10.previous !== (f.previous)) n10.previous = f.previous
        if (n10.points !== (f.points)) n10.points = f.points
      }
      update(f)
      return { node: n9, update }
    })
    n7.append(n8)
    n0.append(n7)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "analytics-map-grid")
    const n12 = document.createElement('article')
    n12.setAttribute('data-slot', "block-panel")
    n12.setAttribute('data-panel', "map")
    const n13 = document.createElement('header')
    n13.setAttribute('data-slot', "block-panel-head")
    const n14 = document.createElement('h3')
    const n15 = document.createTextNode("Visitors right now")
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('span')
    n16.setAttribute('data-slot', "analytics-map-live")
    const n17 = document.createElement('i')
    n17.setAttribute('aria-hidden', "true")
    n16.append(n17)
    const n18 = document.createTextNode('')
    n16.append(n18)
    n13.append(n16)
    n12.append(n13)
    const n19 = document.createElement('us-dot-map') as any
    n19.label = "Online"
    n12.append(n19)
    n11.append(n12)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "analytics-map-side")
    const n21 = document.createElement('article')
    n21.setAttribute('data-slot', "block-panel")
    n21.setAttribute('data-panel', "countries")
    const n22 = document.createElement('header')
    n22.setAttribute('data-slot', "block-panel-head")
    const n23 = document.createElement('h3')
    const n24 = document.createTextNode("Top countries")
    n23.append(n24)
    n22.append(n23)
    n21.append(n22)
    const n25 = document.createElement('us-bar-list') as any
    n25.valueLabel = "Visitors"
    n21.append(n25)
    n20.append(n21)
    const n26 = document.createElement('article')
    n26.setAttribute('data-slot', "block-panel")
    n26.setAttribute('data-panel', "devices")
    const n27 = document.createElement('header')
    n27.setAttribute('data-slot', "block-panel-head")
    const n28 = document.createElement('h3')
    const n29 = document.createTextNode("Devices")
    n28.append(n29)
    n27.append(n28)
    n26.append(n27)
    const n30 = document.createElement('us-donut-chart') as any
    n30.label = "Sessions"
    n26.append(n30)
    n20.append(n26)
    n11.append(n20)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n8list(state.figures)
      attr(n16, 'data-on', state.live ? '' : undefined)
      n18.data = text(state.liveLabel)
      if (n19.geo !== (state.geo)) n19.geo = state.geo
      if (n19.points !== (state.points)) n19.points = state.points
      if (n25.data !== (state.countries)) n25.data = state.countries
      if (n25.limit !== (6)) n25.limit = 6
      if (n30.data !== (state.devices)) n30.data = state.devices
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'analytics-map', controller: controller, agent: {'actions':{'visit':'Add one more visitor to the map (a demo of live traffic).'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAnalyticsMap(tag = 'us-analytics-map') {
  if (!customElements.get(tag)) customElements.define(tag, AnalyticsMapElement)
}
