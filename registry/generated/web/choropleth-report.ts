// Generated from registry/choropleth-report/choropleth-report.spec.mjs: edit the spec, then run `pnpm generate`.
// A metric by country on a choropleth, with tabs that switch the metric and the leading countries ranked beside the map.
// <us-choropleth-report>: set `heading`, `subheading`, `geo`, `metrics`, `metric`, `top` as properties, listen for "metricchange" (the event's detail).
import { createChoroplethReport, type GeoInput, type MapMetric } from '@uispace/maps/blocks/choropleth-report'
import { attr, text, toggle } from '@uispace/web/render'
import { definePillTabs } from './pill-tabs'
import { defineChoroplethMap } from './choropleth-map'
import { defineBarList } from './bar-list'

export class ChoroplethReportElement extends HTMLElement {

  #controller = createChoroplethReport({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    metrics: [] as MapMetric[],
    metric: undefined,
    top: undefined,
    onMetricChange: (detail) => this.dispatchEvent(new CustomEvent('metricchange', { detail })),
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

  #metrics: MapMetric[] = [] as MapMetric[]
  get metrics(): MapMetric[] { return this.#metrics }
  set metrics(value: MapMetric[]) {
    this.#metrics = value
    this.#controller.setMetrics(value)
  }

  #metric?: string
  get metric(): string | undefined { return this.#metric }
  set metric(value: string | undefined) {
    this.#metric = value
    this.#controller.setMetric(value)
  }

  #top?: number
  get top(): number | undefined { return this.#top }
  set top(value: number | undefined) {
    this.#top = value
    this.#controller.setTop(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePillTabs()
    defineChoroplethMap()
    defineBarList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "choropleth-report")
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
    n7.setAttribute('data-slot', "choropleth-report-bar")
    const n8 = document.createElement('us-pill-tabs') as any
    n8.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.metric($event.item.id) })
    n7.append(n8)
    const n9 = document.createElement('small')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n7.append(n9)
    n0.append(n7)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "choropleth-report-grid")
    const n12 = document.createElement('article')
    n12.setAttribute('data-slot', "block-panel")
    n12.setAttribute('data-panel', "map")
    const n13 = document.createElement('header')
    n13.setAttribute('data-slot', "block-panel-head")
    const n14 = document.createElement('h3')
    const n15 = document.createTextNode("By country")
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('small')
    n16.setAttribute('data-slot', "block-note")
    const n17 = document.createTextNode('')
    n16.append(n17)
    n13.append(n16)
    n12.append(n13)
    const n18 = document.createElement('us-choropleth-map') as any
    n12.append(n18)
    n11.append(n12)
    const n19 = document.createElement('article')
    n19.setAttribute('data-slot', "block-panel")
    n19.setAttribute('data-panel', "rank")
    const n20 = document.createElement('header')
    n20.setAttribute('data-slot', "block-panel-head")
    const n21 = document.createElement('h3')
    const n22 = document.createTextNode("Leaders")
    n21.append(n22)
    n20.append(n21)
    n19.append(n20)
    const n23 = document.createElement('p')
    n23.setAttribute('data-slot', "block-note")
    const n24 = document.createTextNode('')
    n23.append(n24)
    n19.append(n23)
    const n25 = document.createElement('us-bar-list') as any
    n19.append(n25)
    n11.append(n19)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.items !== (state.tabs)) n8.items = state.tabs
      if (n8.value !== (state.metricId)) n8.value = state.metricId
      n10.data = text(state.best)
      n17.data = text(state.countries)
      if (n18.geo !== (state.geo)) n18.geo = state.geo
      if (n18.data !== (state.data)) n18.data = state.data
      if (n18.label !== (state.label)) n18.label = state.label
      if (n18.format !== (state.format)) n18.format = state.format
      if (n18.tint !== (state.tint)) n18.tint = state.tint
      n24.data = text(state.rankTitle)
      if (n25.data !== (state.top)) n25.data = state.top
      if (n25.limit !== (state.topCount)) n25.limit = state.topCount
      if (n25.valueLabel !== (state.label)) n25.valueLabel = state.label
      if (n25.format !== (state.format)) n25.format = state.format
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'choropleth-report', controller: controller, agent: {'actions':{'metric':'Switch the metric on the map: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineChoroplethReport(tag = 'us-choropleth-report') {
  if (!customElements.get(tag)) customElements.define(tag, ChoroplethReportElement)
}
