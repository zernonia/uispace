// Generated from registry/cluster-map/cluster-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Thousands of points on a street map, gathered into counted bubbles that split apart as you zoom: click a bubble to zoom to where it splits, click a point for its card; points are coloured by value in three steps.
// <us-cluster-map>: set `points`, `center`, `zoom`, `radius`, `label`, `format`, `mapStyle` as properties, listen for "select", "viewportchange", "mapload" (the event's detail).
import { createClusterMap, type MapPoint, type LngLat } from '@uispace/maps/cluster-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ClusterMapElement extends HTMLElement {

  #controller = createClusterMap({
    points: [] as MapPoint[],
    center: undefined,
    zoom: undefined,
    radius: undefined,
    label: undefined,
    format: undefined,
    mapStyle: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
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

  #points: MapPoint[] = [] as MapPoint[]
  get points(): MapPoint[] { return this.#points }
  set points(value: MapPoint[]) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #center?: LngLat
  get center(): LngLat | undefined { return this.#center }
  set center(value: LngLat | undefined) {
    this.#center = value
    this.#controller.setCenter(value)
  }

  #zoom?: number
  get zoom(): number | undefined { return this.#zoom }
  set zoom(value: number | undefined) {
    this.#zoom = value
    this.#controller.setZoom(value)
  }

  #radius?: number
  get radius(): number | undefined { return this.#radius }
  set radius(value: number | undefined) {
    this.#radius = value
    this.#controller.setRadius(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #format?: Intl.NumberFormatOptions
  get format(): Intl.NumberFormatOptions | undefined { return this.#format }
  set format(value: Intl.NumberFormatOptions | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
  }

  #mapStyle?: string
  get mapStyle(): string | undefined { return this.#mapStyle }
  set mapStyle(value: string | undefined) {
    this.#mapStyle = value
    this.#controller.setMapStyle(value)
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
    n0.setAttribute('data-slot', "cluster-map")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "cluster-map-canvas")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "cluster-map-legend")
    const n3 = document.createElement('p')
    const n4 = document.createElement('b')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n3.append(n4)
    const n6 = document.createElement('small')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n3.append(n6)
    n2.append(n3)
    const n8 = document.createElement('ol')
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (l: any) => l.id, (l: any) => {
      const n10 = document.createElement('li')
      const n11 = document.createElement('i')
      n11.setAttribute('aria-hidden', "true")
      n10.append(n11)
      const n12 = document.createElement('small')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n10.append(n12)
      const update = (next: any) => {
        l = next
        attr(n10, 'data-step', l.id)
        n13.data = text(l.label)
      }
      update(l)
      return { node: n10, update }
    })
    n8.append(n9)
    n2.append(n8)
    n0.append(n2)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "cluster-map-controls")
    const n15 = document.createElement('button')
    n15.setAttribute('type', "button")
    n15.setAttribute('aria-label', "Zoom in")
    n15.addEventListener('click', () => controller.zoomIn())
    const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n16.setAttribute('viewBox', "0 0 24 24")
    n16.setAttribute('aria-hidden', "true")
    n16.setAttribute('data-icon', "")
    const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n17.setAttribute('d', "M12 5v14")
    n16.append(n17)
    const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n18.setAttribute('d', "M5 12h14")
    n16.append(n18)
    n15.append(n16)
    n14.append(n15)
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('aria-label', "Zoom out")
    n19.addEventListener('click', () => controller.zoomOut())
    const n20 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n20.setAttribute('viewBox', "0 0 24 24")
    n20.setAttribute('aria-hidden', "true")
    n20.setAttribute('data-icon', "")
    const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n21.setAttribute('d', "M5 12h14")
    n20.append(n21)
    n19.append(n20)
    n14.append(n19)
    const n22 = document.createElement('button')
    n22.setAttribute('type', "button")
    n22.setAttribute('aria-label', "Show all")
    n22.addEventListener('click', () => controller.fitAll())
    const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n23.setAttribute('viewBox', "0 0 24 24")
    n23.setAttribute('aria-hidden', "true")
    n23.setAttribute('data-icon', "")
    const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n24.setAttribute('d', "M3 8V3h5")
    n23.append(n24)
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n25.setAttribute('d', "M21 8V3h-5")
    n23.append(n25)
    const n26 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n26.setAttribute('d', "M3 16v5h5")
    n23.append(n26)
    const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n27.setAttribute('d', "M21 16v5h-5")
    n23.append(n27)
    n22.append(n23)
    n14.append(n22)
    n0.append(n14)
    const n28 = document.createComment('if')
    const n28show = toggle(n28, () => {
      const n29 = document.createElement('div')
      n29.setAttribute('data-slot', "cluster-map-card")
      n29.setAttribute('role', "group")
      const n30 = document.createElement('b')
      const n31 = document.createTextNode('')
      n30.append(n31)
      n29.append(n30)
      const n32 = document.createElement('small')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n29.append(n32)
      const n34 = document.createElement('button')
      n34.setAttribute('type', "button")
      n34.setAttribute('data-slot', "cluster-map-close")
      n34.setAttribute('aria-label', "Close")
      n34.addEventListener('click', () => controller.select(''))
      const n35 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n35.setAttribute('viewBox', "0 0 24 24")
      n35.setAttribute('aria-hidden', "true")
      n35.setAttribute('data-icon', "")
      const n36 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n36.setAttribute('d', "M18 6 6 18")
      n35.append(n36)
      const n37 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n37.setAttribute('d', "m6 6 12 12")
      n35.append(n37)
      n34.append(n35)
      n29.append(n34)
      return { nodes: [n29], update: () => {
        attr(n29, 'aria-label', state.card?.label ?? '')
        attr(n29, 'data-below', state.card?.below ? '' : undefined)
        n29.style.setProperty('--x', text(state.card?.x ?? '0px'))
        n29.style.setProperty('--y', text(state.card?.y ?? '0px'))
        n31.data = text(state.card?.label ?? '')
        n33.data = text(state.card?.where ?? '')
      } }
    }, undefined)
    n0.append(n28)
    const n38 = document.createComment('if')
    const n38show = toggle(n38, () => {
      const n39 = document.createElement('small')
      n39.setAttribute('data-slot', "cluster-map-attribution")
      const n40 = document.createTextNode('')
      n39.append(n40)
      return { nodes: [n39], update: () => {
        n40.data = text(state.attribution)
      } }
    }, undefined)
    n0.append(n38)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-ready', state.ready ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.count)
      n7.data = text(state.label)
      n9list(state.legend)
      n28show(Boolean(state.card))
      n38show(Boolean(state.attribution))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'cluster-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every place in view.'}} })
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

export function defineClusterMap(tag = 'us-cluster-map') {
  if (!customElements.get(tag)) customElements.define(tag, ClusterMapElement)
}
