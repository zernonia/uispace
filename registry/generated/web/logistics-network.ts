// Generated from registry/logistics-network/logistics-network.spec.mjs: edit the spec, then run `pnpm generate`.
// Freight between a country’s hubs on a flow map, each lane as thick as its volume, with the network’s figures and its busiest lanes in a sidebar.
// <us-logistics-network>: set `heading`, `subheading`, `geo`, `hubs`, `lanes`, `figures`, `unit` as properties, listen for  (the event's detail).
import { createLogisticsNetwork, type MapPoint, type MapFlow, type GeoInput, type NetworkFigure } from '@uispace/maps/blocks/logistics-network'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineFlowMap } from './flow-map'
import { defineBarList } from './bar-list'

export class LogisticsNetworkElement extends HTMLElement {

  #controller = createLogisticsNetwork({
    heading: undefined,
    subheading: undefined,
    geo: undefined as unknown as GeoInput,
    hubs: [] as MapPoint[],
    lanes: [] as MapFlow[],
    figures: undefined,
    unit: undefined,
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

  #hubs: MapPoint[] = [] as MapPoint[]
  get hubs(): MapPoint[] { return this.#hubs }
  set hubs(value: MapPoint[]) {
    this.#hubs = value
    this.#controller.setHubs(value)
  }

  #lanes: MapFlow[] = [] as MapFlow[]
  get lanes(): MapFlow[] { return this.#lanes }
  set lanes(value: MapFlow[]) {
    this.#lanes = value
    this.#controller.setLanes(value)
  }

  #figures?: NetworkFigure[]
  get figures(): NetworkFigure[] | undefined { return this.#figures }
  set figures(value: NetworkFigure[] | undefined) {
    this.#figures = value
    this.#controller.setFigures(value)
  }

  #unit?: string
  get unit(): string | undefined { return this.#unit }
  set unit(value: string | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineFlowMap()
    defineBarList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "logistics-network")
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
    n7.setAttribute('data-slot', "logistics-network-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "map")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Lanes this week")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-flow-map') as any
    n12.projection = "mercator"
    n8.append(n12)
    n7.append(n8)
    const n13 = document.createElement('aside')
    n13.setAttribute('data-slot', "logistics-network-side")
    n13.setAttribute('aria-label', "Network figures")
    const n14 = document.createElement('dl')
    n14.setAttribute('data-slot', "block-figures")
    n14.setAttribute('data-cards', "")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (f: any) => f.id, (f: any) => {
      const n16 = document.createElement('div')
      const n17 = document.createElement('dt')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('dd')
      const n20 = document.createTextNode('')
      n19.append(n20)
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('small')
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          n23.data = text(f.note)
        } }
      }, undefined)
      n19.append(n21)
      n16.append(n19)
      const update = (next: any) => {
        f = next
        n18.data = text(f.label)
        n20.data = text(f.value)
        n21show(Boolean(f.note))
      }
      update(f)
      return { node: n16, update }
    })
    n14.append(n15)
    n13.append(n14)
    const n24 = document.createElement('article')
    n24.setAttribute('data-slot', "block-panel")
    n24.setAttribute('data-panel', "lanes")
    const n25 = document.createElement('header')
    n25.setAttribute('data-slot', "block-panel-head")
    const n26 = document.createElement('h3')
    const n27 = document.createTextNode("Busiest lanes")
    n26.append(n27)
    n25.append(n26)
    n24.append(n25)
    const n28 = document.createElement('us-bar-list') as any
    n24.append(n28)
    n13.append(n24)
    n7.append(n13)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.geo !== (state.geo)) n12.geo = state.geo
      if (n12.points !== (state.hubs)) n12.points = state.hubs
      if (n12.flows !== (state.lanes)) n12.flows = state.lanes
      if (n12.label !== (state.unit)) n12.label = state.unit
      n15list(state.figures)
      if (n28.data !== (state.busiest)) n28.data = state.busiest
      if (n28.valueLabel !== (state.unit)) n28.valueLabel = state.unit
      if (n28.limit !== (6)) n28.limit = 6
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'logistics-network', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLogisticsNetwork(tag = 'us-logistics-network') {
  if (!customElements.get(tag)) customElements.define(tag, LogisticsNetworkElement)
}
