// Generated from registry/heatmap-map/heatmap-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Where points crowd together, as heat on a street map or a globe: far out they melt into density weighted by value; zoom in and the heat gives way to the points themselves, and a click opens a point’s card.
// <us-heatmap-map>: set `points`, `center`, `zoom`, `globe`, `radius`, `label`, `format`, `mapStyle` as properties, listen for "select", "viewportchange", "mapload" (the event's detail).
import { createHeatmapMap, type MapPoint, type LngLat } from '@uispace/maps/heatmap-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeatmapMapElement extends HTMLElement {

  #controller = createHeatmapMap({
    points: [] as MapPoint[],
    center: undefined,
    zoom: undefined,
    globe: undefined,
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

  #globe?: boolean
  get globe(): boolean | undefined { return this.#globe }
  set globe(value: boolean | undefined) {
    this.#globe = value
    this.#controller.setGlobe(value)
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
    n0.setAttribute('data-slot', "heatmap-map")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "heatmap-map-canvas")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "heatmap-map-legend")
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
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "heatmap-map-scale")
    n8.setAttribute('aria-hidden', "true")
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (s: any) => s.id, (s: any) => {
      const n10 = document.createElement('i')
      const update = (next: any) => {
        s = next
        attr(n10, 'data-step', s.id)
      }
      update(s)
      return { node: n10, update }
    })
    n8.append(n9)
    n2.append(n8)
    const n11 = document.createElement('p')
    n11.setAttribute('data-slot', "heatmap-map-ends")
    const n12 = document.createElement('small')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n11.append(n12)
    const n14 = document.createElement('small')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n11.append(n14)
    const n16 = document.createElement('small')
    const n17 = document.createTextNode('')
    n16.append(n17)
    n11.append(n16)
    n2.append(n11)
    n0.append(n2)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "heatmap-map-controls")
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('aria-label', "Zoom in")
    n19.addEventListener('click', () => controller.zoomIn())
    const n20 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n20.setAttribute('viewBox', "0 0 24 24")
    n20.setAttribute('aria-hidden', "true")
    n20.setAttribute('data-icon', "")
    const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n21.setAttribute('d', "M12 5v14")
    n20.append(n21)
    const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n22.setAttribute('d', "M5 12h14")
    n20.append(n22)
    n19.append(n20)
    n18.append(n19)
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('aria-label', "Zoom out")
    n23.addEventListener('click', () => controller.zoomOut())
    const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n24.setAttribute('viewBox', "0 0 24 24")
    n24.setAttribute('aria-hidden', "true")
    n24.setAttribute('data-icon', "")
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n25.setAttribute('d', "M5 12h14")
    n24.append(n25)
    n23.append(n24)
    n18.append(n23)
    const n26 = document.createElement('button')
    n26.setAttribute('type', "button")
    n26.setAttribute('aria-label', "Show all")
    n26.addEventListener('click', () => controller.fitAll())
    const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n27.setAttribute('viewBox', "0 0 24 24")
    n27.setAttribute('aria-hidden', "true")
    n27.setAttribute('data-icon', "")
    const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n28.setAttribute('d', "M3 8V3h5")
    n27.append(n28)
    const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n29.setAttribute('d', "M21 8V3h-5")
    n27.append(n29)
    const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n30.setAttribute('d', "M3 16v5h5")
    n27.append(n30)
    const n31 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n31.setAttribute('d', "M21 16v5h-5")
    n27.append(n31)
    n26.append(n27)
    n18.append(n26)
    n0.append(n18)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('div')
      n33.setAttribute('data-slot', "heatmap-map-card")
      n33.setAttribute('role', "group")
      const n34 = document.createElement('b')
      const n35 = document.createTextNode('')
      n34.append(n35)
      n33.append(n34)
      const n36 = document.createElement('small')
      const n37 = document.createTextNode('')
      n36.append(n37)
      n33.append(n36)
      const n38 = document.createElement('button')
      n38.setAttribute('type', "button")
      n38.setAttribute('data-slot', "heatmap-map-close")
      n38.setAttribute('aria-label', "Close")
      n38.addEventListener('click', () => controller.select(''))
      const n39 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n39.setAttribute('viewBox', "0 0 24 24")
      n39.setAttribute('aria-hidden', "true")
      n39.setAttribute('data-icon', "")
      const n40 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n40.setAttribute('d', "M18 6 6 18")
      n39.append(n40)
      const n41 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n41.setAttribute('d', "m6 6 12 12")
      n39.append(n41)
      n38.append(n39)
      n33.append(n38)
      return { nodes: [n33], update: () => {
        attr(n33, 'aria-label', state.card?.label ?? '')
        attr(n33, 'data-below', state.card?.below ? '' : undefined)
        n33.style.setProperty('--x', text(state.card?.x ?? '0px'))
        n33.style.setProperty('--y', text(state.card?.y ?? '0px'))
        n35.data = text(state.card?.label ?? '')
        n37.data = text(state.card?.where ?? '')
      } }
    }, undefined)
    n0.append(n32)
    const n42 = document.createComment('if')
    const n42show = toggle(n42, () => {
      const n43 = document.createElement('small')
      n43.setAttribute('data-slot', "heatmap-map-attribution")
      const n44 = document.createTextNode('')
      n43.append(n44)
      return { nodes: [n43], update: () => {
        n44.data = text(state.attribution)
      } }
    }, undefined)
    n0.append(n42)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-ready', state.ready ? '' : undefined)
      attr(n0, 'data-globe', state.globe ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.count)
      n7.data = text(state.label)
      n9list(state.steps)
      n13.data = text(state.low)
      n15.data = text(state.mode)
      n17.data = text(state.high)
      n32show(Boolean(state.card))
      n42show(Boolean(state.attribution))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'heatmap-map', controller: controller, agent: {'actions':{'select':'Open one point: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','showPoints':'Zoom in to where single points show, around the densest spot.','fitAll':'Fit every point in view.'}} })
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

export function defineHeatmapMap(tag = 'us-heatmap-map') {
  if (!customElements.get(tag)) customElements.define(tag, HeatmapMapElement)
}
