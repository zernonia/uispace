// Generated from registry/uptime-monitor/uptime-monitor.spec.mjs: edit the spec, then run `pnpm generate`.
// A status map of edge locations, each pin coloured by its health, beside a list of every location with its latency and uptime; choosing one on the map or in the list opens it in both, with its last 90 days.
// <us-uptime-monitor>: set `heading`, `subheading`, `regions`, `selected` as properties, listen for "select" (the event's detail).
import { createUptimeMonitor, type EdgeRegion } from '@uispace/maps/blocks/uptime-monitor'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineStatus } from './status'
import { defineTileMap } from './tile-map'
import { defineUptimeBars } from './uptime-bars'

export class UptimeMonitorElement extends HTMLElement {

  #controller = createUptimeMonitor({
    heading: undefined,
    subheading: undefined,
    regions: [] as EdgeRegion[],
    selected: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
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

  #regions: EdgeRegion[] = [] as EdgeRegion[]
  get regions(): EdgeRegion[] { return this.#regions }
  set regions(value: EdgeRegion[]) {
    this.#regions = value
    this.#controller.setRegions(value)
  }

  #selected?: string
  get selected(): string | undefined { return this.#selected }
  set selected(value: string | undefined) {
    this.#selected = value
    this.#controller.setSelected(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineStatus()
    defineTileMap()
    defineUptimeBars()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "uptime-monitor")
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
    n7.setAttribute('data-slot', "uptime-monitor-bar")
    const n8 = document.createElement('us-status') as any
    n7.append(n8)
    const n9 = document.createElement('small')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n7.append(n9)
    n0.append(n7)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "uptime-monitor-grid")
    const n12 = document.createElement('article')
    n12.setAttribute('data-slot', "block-panel")
    n12.setAttribute('data-panel', "map")
    const n13 = document.createElement('header')
    n13.setAttribute('data-slot', "block-panel-head")
    const n14 = document.createElement('h3')
    const n15 = document.createTextNode("Edge network")
    n14.append(n15)
    n13.append(n14)
    n12.append(n13)
    const n16 = document.createElement('us-tile-map') as any
    n16.addEventListener('select', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.fromMap($event.id) })
    n12.append(n16)
    n11.append(n12)
    const n17 = document.createElement('article')
    n17.setAttribute('data-slot', "block-panel")
    n17.setAttribute('data-panel', "list")
    const n18 = document.createElement('header')
    n18.setAttribute('data-slot', "block-panel-head")
    const n19 = document.createElement('h3')
    const n20 = document.createTextNode("Locations")
    n19.append(n20)
    n18.append(n19)
    n17.append(n18)
    const n21 = document.createElement('ul')
    n21.setAttribute('data-slot', "uptime-monitor-list")
    const n22 = document.createComment('each')
    const n22list = keyed(n22, (r: any) => r.id, (r: any) => {
      const n23 = document.createElement('li')
      const n24 = document.createElement('button')
      n24.setAttribute('type', "button")
      n24.addEventListener('click', () => controller.select(r.id))
      const n25 = document.createElement('i')
      n25.setAttribute('aria-hidden', "true")
      n24.append(n25)
      const n26 = document.createElement('span')
      const n27 = document.createElement('b')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('small')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n26.append(n29)
      n24.append(n26)
      const n31 = document.createElement('span')
      n31.setAttribute('data-slot', "uptime-monitor-nums")
      const n32 = document.createElement('b')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createElement('small')
      const n35 = document.createTextNode('')
      n34.append(n35)
      n31.append(n34)
      n24.append(n31)
      n23.append(n24)
      const update = (next: any) => {
        r = next
        attr(n24, 'aria-pressed', r.on ? 'true' : 'false')
        attr(n24, 'data-status', r.status)
        n28.data = text(r.label)
        n30.data = text(r.word)
        n33.data = text(r.latency)
        n35.data = text(r.uptime)
      }
      update(r)
      return { node: n23, update }
    })
    n21.append(n22)
    n17.append(n21)
    n11.append(n17)
    n0.append(n11)
    const n36 = document.createElement('article')
    n36.setAttribute('data-slot', "block-panel")
    n36.setAttribute('data-panel', "history")
    const n37 = document.createElement('header')
    n37.setAttribute('data-slot', "block-panel-head")
    const n38 = document.createElement('h3')
    const n39 = document.createTextNode("History")
    n38.append(n39)
    n37.append(n38)
    n36.append(n37)
    const n40 = document.createElement('p')
    n40.setAttribute('data-slot', "block-note")
    const n41 = document.createTextNode('')
    n40.append(n41)
    n36.append(n40)
    const n42 = document.createElement('us-uptime-bars') as any
    n36.append(n42)
    n0.append(n36)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.status !== (state.overallStatus)) n8.status = state.overallStatus
      if (n8.label !== (state.overall)) n8.label = state.overall
      n10.data = text(state.summary)
      if (n16.markers !== (state.markers)) n16.markers = state.markers
      if (n16.selected !== (state.selected)) n16.selected = state.selected
      if (n16.zoom !== (0.85)) n16.zoom = 0.85
      if (n16.center !== ([30, 18])) n16.center = [30, 18]
      n22list(state.rows)
      n41.data = text(state.historyTitle)
      if (n42.services !== (state.services)) n42.services = state.services
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'uptime-monitor', controller: controller, agent: {'actions':{'select':'Choose a location, in the list and on the map: pass its id.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineUptimeMonitor(tag = 'us-uptime-monitor') {
  if (!customElements.get(tag)) customElements.define(tag, UptimeMonitorElement)
}
