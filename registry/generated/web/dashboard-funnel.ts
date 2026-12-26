// Generated from registry/dashboard-funnel/dashboard-funnel.spec.mjs: edit the spec, then run `pnpm generate`.
// A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.
// <us-dashboard-funnel>: set `heading`, `subheading`, `steps`, `sources`, `sourcesLabel` as properties, listen for  (the event's detail).
import { createDashboardFunnel, type ChartDatum, type DonutDatum } from '@uispace/core/blocks/dashboard-funnel'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineFunnelChart } from './funnel-chart'
import { defineDonutChart } from './donut-chart'

export class DashboardFunnelElement extends HTMLElement {

  #controller = createDashboardFunnel({
    heading: undefined,
    subheading: undefined,
    steps: [] as ChartDatum[],
    sources: [] as DonutDatum[],
    sourcesLabel: undefined,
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

  #steps: ChartDatum[] = [] as ChartDatum[]
  get steps(): ChartDatum[] { return this.#steps }
  set steps(value: ChartDatum[]) {
    this.#steps = value
    this.#controller.setSteps(value)
  }

  #sources: DonutDatum[] = [] as DonutDatum[]
  get sources(): DonutDatum[] { return this.#sources }
  set sources(value: DonutDatum[]) {
    this.#sources = value
    this.#controller.setSources(value)
  }

  #sourcesLabel?: string
  get sourcesLabel(): string | undefined { return this.#sourcesLabel }
  set sourcesLabel(value: string | undefined) {
    this.#sourcesLabel = value
    this.#controller.setSourcesLabel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineFunnelChart()
    defineDonutChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-funnel")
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
    const n7 = document.createElement('dl')
    n7.setAttribute('data-slot', "block-figures")
    n7.setAttribute('data-cards', "")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (f: any) => f.id, (f: any) => {
      const n9 = document.createElement('div')
      const n10 = document.createElement('dt')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('dd')
      const n13 = document.createTextNode('')
      n12.append(n13)
      const n14 = document.createElement('small')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n12.append(n14)
      n9.append(n12)
      const update = (next: any) => {
        f = next
        n11.data = text(f.label)
        n13.data = text(f.value)
        n15.data = text(f.note)
      }
      update(f)
      return { node: n9, update }
    })
    n7.append(n8)
    n0.append(n7)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "dashboard-funnel-grid")
    const n17 = document.createElement('article')
    n17.setAttribute('data-slot', "block-panel")
    n17.setAttribute('data-panel', "funnel")
    const n18 = document.createElement('header')
    n18.setAttribute('data-slot', "block-panel-head")
    const n19 = document.createElement('h3')
    const n20 = document.createTextNode("Funnel")
    n19.append(n20)
    n18.append(n19)
    n17.append(n18)
    const n21 = document.createElement('us-funnel-chart') as any
    n17.append(n21)
    n16.append(n17)
    const n22 = document.createElement('article')
    n22.setAttribute('data-slot', "block-panel")
    n22.setAttribute('data-panel', "sources")
    const n23 = document.createElement('header')
    n23.setAttribute('data-slot', "block-panel-head")
    const n24 = document.createElement('h3')
    const n25 = document.createTextNode("Where they came from")
    n24.append(n25)
    n23.append(n24)
    n22.append(n23)
    const n26 = document.createElement('us-donut-chart') as any
    n22.append(n26)
    n16.append(n22)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n8list(state.figures)
      if (n21.data !== (state.steps)) n21.data = state.steps
      if (n26.data !== (state.sources)) n26.data = state.sources
      if (n26.label !== (state.sourcesLabel)) n26.label = state.sourcesLabel
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-funnel', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardFunnel(tag = 'us-dashboard-funnel') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardFunnelElement)
}
