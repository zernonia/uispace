// Generated from registry/dashboard-uptime/dashboard-uptime.spec.mjs: edit the spec, then run `pnpm generate`.
// Uptime at a glance: the overall status and figures, bars per service and a response-time chart.
// <us-dashboard-uptime>: set `heading`, `subheading`, `services`, `latency`, `status`, `label` as properties, listen for  (the event's detail).
import { createDashboardUptime, type Service, type ChartDatum, type StatusKind } from '@uispace/core/blocks/dashboard-uptime'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineStatus } from './status'
import { defineUptimeBars } from './uptime-bars'
import { defineLineChart } from './line-chart'

export class DashboardUptimeElement extends HTMLElement {

  #controller = createDashboardUptime({
    heading: undefined,
    subheading: undefined,
    services: [] as Service[],
    latency: [] as ChartDatum[],
    status: undefined,
    label: undefined,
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

  #services: Service[] = [] as Service[]
  get services(): Service[] { return this.#services }
  set services(value: Service[]) {
    this.#services = value
    this.#controller.setServices(value)
  }

  #latency: ChartDatum[] = [] as ChartDatum[]
  get latency(): ChartDatum[] { return this.#latency }
  set latency(value: ChartDatum[]) {
    this.#latency = value
    this.#controller.setLatency(value)
  }

  #status?: StatusKind
  get status(): StatusKind | undefined { return this.#status }
  set status(value: StatusKind | undefined) {
    this.#status = value
    this.#controller.setStatus(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineStatus()
    defineUptimeBars()
    defineLineChart()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-uptime")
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
    n7.setAttribute('data-slot', "dashboard-uptime-top")
    const n8 = document.createElement('us-status') as any
    n7.append(n8)
    const n9 = document.createElement('dl')
    n9.setAttribute('data-slot', "block-figures")
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (f: any) => f.id, (f: any) => {
      const n11 = document.createElement('div')
      const n12 = document.createElement('dt')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('dd')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      const update = (next: any) => {
        f = next
        n13.data = text(f.label)
        n15.data = text(f.value)
      }
      update(f)
      return { node: n11, update }
    })
    n9.append(n10)
    n7.append(n9)
    n0.append(n7)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "dashboard-uptime-grid")
    const n17 = document.createElement('us-uptime-bars') as any
    n16.append(n17)
    const n18 = document.createElement('article')
    n18.setAttribute('data-slot', "block-panel")
    n18.setAttribute('data-panel', "latency")
    const n19 = document.createElement('header')
    n19.setAttribute('data-slot', "block-panel-head")
    const n20 = document.createElement('h3')
    const n21 = document.createTextNode("Response time (ms)")
    n20.append(n21)
    n19.append(n20)
    n18.append(n19)
    const n22 = document.createElement('us-line-chart') as any
    n18.append(n22)
    n16.append(n18)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.status !== (state.status)) n8.status = state.status
      if (n8.label !== (state.label)) n8.label = state.label
      n10list(state.figures)
      if (n17.services !== (state.services)) n17.services = state.services
      if (n22.data !== (state.latency)) n22.data = state.latency
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-uptime', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardUptime(tag = 'us-dashboard-uptime') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardUptimeElement)
}
