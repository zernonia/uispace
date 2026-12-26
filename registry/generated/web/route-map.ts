// Generated from registry/route-map/route-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A trip on a street map with its alternatives: choose a route on the map or in the list, then play to send a vehicle along it while the part behind it fades and the time and distance left count down.
// <us-route-map>: set `routes`, `stops`, `selected`, `mapStyle`, `playback` as properties, listen for "select", "arrive", "viewportchange", "mapload" (the event's detail).
import { createRouteMap, type MapRoute, type MapMarker } from '@uispace/maps/route-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class RouteMapElement extends HTMLElement {

  #controller = createRouteMap({
    routes: [] as MapRoute[],
    stops: undefined,
    selected: undefined,
    mapStyle: undefined,
    playback: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
    onArrive: (detail) => this.dispatchEvent(new CustomEvent('arrive', { detail })),
    onViewportChange: (detail) => this.dispatchEvent(new CustomEvent('viewportchange', { detail })),
    onMapLoad: (detail) => this.dispatchEvent(new CustomEvent('mapload', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #routes: MapRoute[] = [] as MapRoute[]
  get routes(): MapRoute[] { return this.#routes }
  set routes(value: MapRoute[]) {
    this.#routes = value
    this.#controller.setRoutes(value)
  }

  #stops?: MapMarker[]
  get stops(): MapMarker[] | undefined { return this.#stops }
  set stops(value: MapMarker[] | undefined) {
    this.#stops = value
    this.#controller.setStops(value)
  }

  #selected?: string
  get selected(): string | undefined { return this.#selected }
  set selected(value: string | undefined) {
    this.#selected = value
    this.#controller.setSelected(value)
  }

  #mapStyle?: string
  get mapStyle(): string | undefined { return this.#mapStyle }
  set mapStyle(value: string | undefined) {
    this.#mapStyle = value
    this.#controller.setMapStyle(value)
  }

  #playback?: number
  get playback(): number | undefined { return this.#playback }
  set playback(value: number | undefined) {
    this.#playback = value
    this.#controller.setPlayback(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "route-map")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "route-map-canvas")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "route-map-panel")
    const n3 = document.createElement('div')
    n3.setAttribute('data-slot', "route-map-trip")
    const n4 = document.createElement('button')
    n4.setAttribute('type', "button")
    n4.setAttribute('data-slot', "route-map-play")
    n4.addEventListener('click', () => controller.toggle())
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n6.setAttribute('viewBox', "0 0 24 24")
      n6.setAttribute('aria-hidden', "true")
      n6.setAttribute('data-icon', "")
      const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n7.setAttribute('d', "M7 4h3v16H7Z")
      n6.append(n7)
      const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n8.setAttribute('d', "M14 4h3v16h-3Z")
      n6.append(n8)
      return { nodes: [n6], update: () => {
      } }
    }, undefined)
    n4.append(n5)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n10.setAttribute('viewBox', "0 0 24 24")
      n10.setAttribute('aria-hidden', "true")
      n10.setAttribute('data-icon', "")
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n11.setAttribute('d', "M7 4v16l13-8Z")
      n10.append(n11)
      return { nodes: [n10], update: () => {
      } }
    }, undefined)
    n4.append(n9)
    n3.append(n4)
    const n12 = document.createElement('p')
    n12.setAttribute('aria-live', "polite")
    const n13 = document.createElement('b')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('small')
    const n16 = document.createTextNode('')
    n15.append(n16)
    n12.append(n15)
    n3.append(n12)
    const n17 = document.createElement('div')
    n17.setAttribute('data-slot', "route-map-progress")
    n17.setAttribute('role', "progressbar")
    n17.setAttribute('aria-label', "Trip")
    const n18 = document.createElement('i')
    n17.append(n18)
    n3.append(n17)
    n2.append(n3)
    const n19 = document.createElement('ul')
    n19.setAttribute('data-slot', "route-map-routes")
    n19.setAttribute('aria-label', "Routes")
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (r: any) => r.id, (r: any) => {
      const n21 = document.createElement('li')
      const n22 = document.createElement('button')
      n22.setAttribute('type', "button")
      n22.setAttribute('data-slot', "route-map-route")
      n22.addEventListener('click', () => controller.select(r.id))
      const n23 = document.createElement('span')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createElement('b')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n22.append(n25)
      const n27 = document.createElement('small')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n22.append(n27)
      n21.append(n22)
      const update = (next: any) => {
        r = next
        attr(n22, 'aria-pressed', r.selected ? 'true' : 'false')
        n24.data = text(r.label)
        n26.data = text(r.time)
        n28.data = text(r.distance + (r.extra ? ' · ' + r.extra : ''))
      }
      update(r)
      return { node: n21, update }
    })
    n19.append(n20)
    n2.append(n19)
    n0.append(n2)
    const n29 = document.createComment('if')
    const n29show = toggle(n29, () => {
      const n30 = document.createElement('small')
      n30.setAttribute('data-slot', "route-map-attribution")
      const n31 = document.createTextNode('')
      n30.append(n31)
      return { nodes: [n30], update: () => {
        n31.data = text(state.attribution)
      } }
    }, undefined)
    n0.append(n29)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-ready', state.ready ? '' : undefined)
      attr(n0, 'data-playing', state.playing ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n4, 'aria-label', state.playing ? 'Pause' : state.done ? 'Play again' : 'Play')
      n5show(Boolean(state.playing))
      n9show(Boolean(!state.playing))
      n14.data = text(state.eta)
      n16.data = text(state.done ? 'Arrived' : state.left + ' to go')
      attr(n17, 'aria-valuenow', state.percent)
      n17.style.setProperty('--p', text(state.progress))
      n20list(state.routes)
      n29show(Boolean(state.attribution))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'route-map', controller: controller, agent: {'actions':{'select':'Open one stop: pass its id.','play':'Play the trip along the route.','pause':'Pause the trip.','toggle':'Play the trip, or pause it.','seek':'Jump along the route: pass 0 (start) to 1 (end).','fit':'Fit the whole route in view.'}} })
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

export function defineRouteMap(tag = 'us-route-map') {
  if (!customElements.get(tag)) customElements.define(tag, RouteMapElement)
}
