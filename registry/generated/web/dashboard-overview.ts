// Generated from registry/dashboard-overview/dashboard-overview.spec.mjs: edit the spec, then run `pnpm generate`.
// A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.
// <us-dashboard-overview>: set `heading`, `subheading`, `ranges`, `range` as properties, listen for "rangechange" (the event's detail).
import { createDashboardOverview, type OverviewRange } from '@uispace/core/blocks/dashboard-overview'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { definePillTabs } from './pill-tabs'
import { defineStatCard } from './stat-card'
import { defineAreaChart } from './area-chart'
import { defineBarList } from './bar-list'

export class DashboardOverviewElement extends HTMLElement {

  #controller = createDashboardOverview({
    heading: undefined,
    subheading: undefined,
    ranges: [] as OverviewRange[],
    range: undefined,
    onRangeChange: (detail) => this.dispatchEvent(new CustomEvent('rangechange', { detail })),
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

  #ranges: OverviewRange[] = [] as OverviewRange[]
  get ranges(): OverviewRange[] { return this.#ranges }
  set ranges(value: OverviewRange[]) {
    this.#ranges = value
    this.#controller.setRanges(value)
  }

  #range?: string
  get range(): string | undefined { return this.#range }
  set range(value: string | undefined) {
    this.#range = value
    this.#controller.setRange(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePillTabs()
    defineStatCard()
    defineAreaChart()
    defineBarList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-overview")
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
    n7.setAttribute('data-slot', "dashboard-overview-bar")
    const n8 = document.createElement('p')
    const n9 = document.createTextNode("Overview")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('us-pill-tabs') as any
    n10.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.range($event.item.id) })
    n7.append(n10)
    n0.append(n7)
    const n11 = document.createElement('ul')
    n11.setAttribute('data-slot', "dashboard-overview-stats")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (s: any) => s.id, (s: any) => {
      const n13 = document.createElement('li')
      const n14 = document.createElement('us-stat-card') as any
      n13.append(n14)
      const update = (next: any) => {
        s = next
        if (n14.label !== (s.label)) n14.label = s.label
        if (n14.value !== (s.value)) n14.value = s.value
        if (n14.previous !== (s.previous)) n14.previous = s.previous
        if (n14.format !== (s.format)) n14.format = s.format
        if (n14.points !== (s.points)) n14.points = s.points
        if (n14.better !== (s.better)) n14.better = s.better
        if (n14.period !== (s.period)) n14.period = s.period
      }
      update(s)
      return { node: n13, update }
    })
    n11.append(n12)
    n0.append(n11)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "dashboard-overview-grid")
    const n16 = document.createElement('article')
    n16.setAttribute('data-slot', "block-panel")
    n16.setAttribute('data-panel', "traffic")
    const n17 = document.createElement('header')
    n17.setAttribute('data-slot', "block-panel-head")
    const n18 = document.createElement('h3')
    const n19 = document.createTextNode("Traffic by source")
    n18.append(n19)
    n17.append(n18)
    n16.append(n17)
    const n20 = document.createElement('us-area-chart') as any
    n16.append(n20)
    n15.append(n16)
    const n21 = document.createElement('article')
    n21.setAttribute('data-slot', "block-panel")
    n21.setAttribute('data-panel', "pages")
    const n22 = document.createElement('header')
    n22.setAttribute('data-slot', "block-panel-head")
    const n23 = document.createElement('h3')
    const n24 = document.createTextNode("Top pages")
    n23.append(n24)
    n22.append(n23)
    n21.append(n22)
    const n25 = document.createElement('us-bar-list') as any
    n25.valueLabel = "Views"
    n21.append(n25)
    n15.append(n21)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n10.items !== (state.tabs)) n10.items = state.tabs
      if (n10.value !== (state.rangeId)) n10.value = state.rangeId
      n12list(state.stats)
      if (n20.series !== (state.series)) n20.series = state.series
      if (n20.data !== (state.rows)) n20.data = state.rows
      if (n25.data !== (state.pages)) n25.data = state.pages
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-overview', controller: controller, agent: {'actions':{'range':'Switch the time range: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardOverview(tag = 'us-dashboard-overview') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardOverviewElement)
}
