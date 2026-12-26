// Generated from registry/delivery-tracker/delivery-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// An order on its way: play the courier’s trip on the route map while the panel shows the order’s steps, the courier and what is in the bag, and marks it delivered when they arrive.
// <us-delivery-tracker>: set `heading`, `subheading`, `route`, `stops`, `order` as properties, listen for "delivered" (the event's detail).
import { createDeliveryTracker, type MapRoute, type MapMarker, type DeliveryOrder } from '@uispace/maps/blocks/delivery-tracker'
import { attr, text, toggle } from '@uispace/web/render'
import { defineRouteMap } from './route-map'
import { defineSteps } from './steps'
import { defineDataList } from './data-list'

export class DeliveryTrackerElement extends HTMLElement {

  #controller = createDeliveryTracker({
    heading: undefined,
    subheading: undefined,
    route: undefined as unknown as MapRoute,
    stops: undefined,
    order: undefined as unknown as DeliveryOrder,
    onDelivered: (detail) => this.dispatchEvent(new CustomEvent('delivered', { detail })),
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

  #route: MapRoute = undefined as unknown as MapRoute
  get route(): MapRoute { return this.#route }
  set route(value: MapRoute) {
    this.#route = value
    this.#controller.setRoute(value)
  }

  #stops?: MapMarker[]
  get stops(): MapMarker[] | undefined { return this.#stops }
  set stops(value: MapMarker[] | undefined) {
    this.#stops = value
    this.#controller.setStops(value)
  }

  #order: DeliveryOrder = undefined as unknown as DeliveryOrder
  get order(): DeliveryOrder { return this.#order }
  set order(value: DeliveryOrder) {
    this.#order = value
    this.#controller.setOrder(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineRouteMap()
    defineSteps()
    defineDataList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "delivery-tracker")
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
    n7.setAttribute('data-slot', "delivery-tracker-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "delivery-tracker-map")
    const n9 = document.createElement('us-route-map') as any
    n9.addEventListener('arrive', () => { controller.arrive() })
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('article')
    n10.setAttribute('data-slot', "block-panel")
    n10.setAttribute('data-panel', "order")
    const n11 = document.createElement('header')
    n11.setAttribute('data-slot', "block-panel-head")
    const n12 = document.createElement('h3')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n11.append(n12)
    n10.append(n11)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "delivery-tracker-status")
    n14.setAttribute('role', "status")
    const n15 = document.createElement('b')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n14.append(n15)
    const n17 = document.createElement('small')
    const n18 = document.createTextNode('')
    n17.append(n18)
    n14.append(n17)
    n10.append(n14)
    const n19 = document.createElement('us-steps') as any
    n10.append(n19)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "delivery-tracker-courier")
    const n21 = document.createElement('span')
    n21.setAttribute('data-slot', "delivery-tracker-avatar")
    n21.setAttribute('aria-hidden', "true")
    const n22 = document.createComment('if')
    const n22show = toggle(n22, () => {
      const n23 = document.createElement('img')
      n23.setAttribute('alt', "")
      n23.setAttribute('decoding', "async")
      return { nodes: [n23], update: () => {
        attr(n23, 'src', state.photo)
      } }
    }, undefined)
    n21.append(n22)
    const n24 = document.createTextNode('')
    n21.append(n24)
    n20.append(n21)
    const n25 = document.createElement('span')
    const n26 = document.createElement('b')
    const n27 = document.createTextNode('')
    n26.append(n27)
    n25.append(n26)
    const n28 = document.createElement('small')
    const n29 = document.createTextNode('')
    n28.append(n29)
    n25.append(n28)
    n20.append(n25)
    n10.append(n20)
    const n30 = document.createElement('div')
    n30.setAttribute('data-slot', "delivery-tracker-where")
    const n31 = document.createElement('small')
    const n32 = document.createTextNode("From ")
    n31.append(n32)
    const n33 = document.createTextNode('')
    n31.append(n33)
    n30.append(n31)
    const n34 = document.createElement('b')
    const n35 = document.createTextNode('')
    n34.append(n35)
    n30.append(n34)
    n10.append(n30)
    const n36 = document.createElement('us-data-list') as any
    n10.append(n36)
    const n37 = document.createElement('p')
    n37.setAttribute('data-slot', "delivery-tracker-total")
    const n38 = document.createElement('span')
    const n39 = document.createTextNode("Total")
    n38.append(n39)
    n37.append(n38)
    const n40 = document.createElement('b')
    const n41 = document.createTextNode('')
    n40.append(n41)
    n37.append(n40)
    n10.append(n37)
    n7.append(n10)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.routes !== (state.routes)) n9.routes = state.routes
      if (n9.stops !== (state.stops)) n9.stops = state.stops
      n13.data = text(state.orderId)
      attr(n14, 'data-done', state.delivered ? '' : undefined)
      n16.data = text(state.status)
      n18.data = text(state.eta)
      if (n19.items !== (state.steps)) n19.items = state.steps
      if (n19.current !== (state.current)) n19.current = state.current
      n22show(Boolean(state.photo))
      n24.data = text(state.initials)
      n27.data = text(state.courier)
      n29.data = text(state.vehicle)
      n33.data = text(state.place)
      n35.data = text(state.address)
      if (n36.items !== (state.items)) n36.items = state.items
      n41.data = text(state.total)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'delivery-tracker', controller: controller, agent: {'actions':{'arrive':'Mark the order delivered.','reset':'Start the trip again from the beginning.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDeliveryTracker(tag = 'us-delivery-tracker') {
  if (!customElements.get(tag)) customElements.define(tag, DeliveryTrackerElement)
}
