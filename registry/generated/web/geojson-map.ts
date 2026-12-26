// Generated from registry/geojson-map/geojson-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Your own shapes on a street map: areas, lines and points from GeoJSON, coloured by kind, with a legend that shows or hides each kind. Pointing at a shape names it; clicking one fits the map to it and opens its card.
// <us-geojson-map>: set `data`, `kinds`, `center`, `zoom`, `selected`, `mapStyle` as properties, listen for "select", "viewportchange", "mapload" (the event's detail).
import { createGeojsonMap, type MapFeatureCollection, type MapKind, type LngLat } from '@uispace/maps/geojson-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class GeojsonMapElement extends HTMLElement {

  #controller = createGeojsonMap({
    data: undefined as unknown as MapFeatureCollection,
    kinds: undefined,
    center: undefined,
    zoom: undefined,
    selected: undefined,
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

  #data: MapFeatureCollection = undefined as unknown as MapFeatureCollection
  get data(): MapFeatureCollection { return this.#data }
  set data(value: MapFeatureCollection) {
    this.#data = value
    this.#controller.setData(value)
  }

  #kinds?: MapKind[]
  get kinds(): MapKind[] | undefined { return this.#kinds }
  set kinds(value: MapKind[] | undefined) {
    this.#kinds = value
    this.#controller.setKinds(value)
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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "geojson-map")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "geojson-map-canvas")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "geojson-map-legend")
    n2.setAttribute('role', "group")
    n2.setAttribute('aria-label', "Show or hide")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (k: any) => k.id, (k: any) => {
      const n4 = document.createElement('button')
      n4.setAttribute('type', "button")
      n4.addEventListener('click', () => controller.toggle(k.id))
      const n5 = document.createElement('i')
      n5.setAttribute('aria-hidden', "true")
      n4.append(n5)
      const n6 = document.createElement('span')
      n6.setAttribute('aria-hidden', "true")
      const n7 = document.createTextNode('')
      n6.append(n7)
      n4.append(n6)
      const n8 = document.createElement('small')
      n8.setAttribute('aria-hidden', "true")
      const n9 = document.createTextNode('')
      n8.append(n9)
      n4.append(n8)
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "sr-only")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n4.append(n10)
      const update = (next: any) => {
        k = next
        attr(n4, 'aria-pressed', k.shown ? 'true' : 'false')
        n4.style.setProperty('--c', text(k.color))
        n7.data = text(k.label)
        n9.data = text(k.count)
        n11.data = text(k.name)
      }
      update(k)
      return { node: n4, update }
    })
    n2.append(n3)
    n0.append(n2)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "geojson-map-controls")
    const n13 = document.createElement('button')
    n13.setAttribute('type', "button")
    n13.setAttribute('aria-label', "Zoom in")
    n13.addEventListener('click', () => controller.zoomIn())
    const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n14.setAttribute('viewBox', "0 0 24 24")
    n14.setAttribute('aria-hidden', "true")
    n14.setAttribute('data-icon', "")
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n15.setAttribute('d', "M12 5v14")
    n14.append(n15)
    const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n16.setAttribute('d', "M5 12h14")
    n14.append(n16)
    n13.append(n14)
    n12.append(n13)
    const n17 = document.createElement('button')
    n17.setAttribute('type', "button")
    n17.setAttribute('aria-label', "Zoom out")
    n17.addEventListener('click', () => controller.zoomOut())
    const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n18.setAttribute('viewBox', "0 0 24 24")
    n18.setAttribute('aria-hidden', "true")
    n18.setAttribute('data-icon', "")
    const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n19.setAttribute('d', "M5 12h14")
    n18.append(n19)
    n17.append(n18)
    n12.append(n17)
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('aria-label', "Show all")
    n20.addEventListener('click', () => controller.fitAll())
    const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n21.setAttribute('viewBox', "0 0 24 24")
    n21.setAttribute('aria-hidden', "true")
    n21.setAttribute('data-icon', "")
    const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n22.setAttribute('d', "M3 8V3h5")
    n21.append(n22)
    const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n23.setAttribute('d', "M21 8V3h-5")
    n21.append(n23)
    const n24 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n24.setAttribute('d', "M3 16v5h5")
    n21.append(n24)
    const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n25.setAttribute('d', "M21 16v5h-5")
    n21.append(n25)
    n20.append(n21)
    n12.append(n20)
    n0.append(n12)
    const n26 = document.createComment('if')
    const n26show = toggle(n26, () => {
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "geojson-map-tip")
      n27.setAttribute('aria-hidden', "true")
      const n28 = document.createElement('b')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n27.append(n28)
      const n30 = document.createElement('small')
      const n31 = document.createTextNode('')
      n30.append(n31)
      n27.append(n30)
      return { nodes: [n27], update: () => {
        n27.style.setProperty('--x', text(state.tip?.x ?? '0px'))
        n27.style.setProperty('--y', text(state.tip?.y ?? '0px'))
        n29.data = text(state.tip?.label ?? '')
        n31.data = text(state.tip?.kind ?? '')
      } }
    }, undefined)
    n0.append(n26)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('div')
      n33.setAttribute('data-slot', "geojson-map-card")
      n33.setAttribute('role', "group")
      const n34 = document.createElement('small')
      const n35 = document.createTextNode('')
      n34.append(n35)
      n33.append(n34)
      const n36 = document.createElement('b')
      const n37 = document.createTextNode('')
      n36.append(n37)
      n33.append(n36)
      const n38 = document.createComment('if')
      const n38show = toggle(n38, () => {
        const n39 = document.createElement('p')
        const n40 = document.createTextNode('')
        n39.append(n40)
        return { nodes: [n39], update: () => {
          n40.data = text(state.card?.detail ?? '')
        } }
      }, undefined)
      n33.append(n38)
      const n41 = document.createElement('button')
      n41.setAttribute('type', "button")
      n41.setAttribute('data-slot', "geojson-map-close")
      n41.setAttribute('aria-label', "Close")
      n41.addEventListener('click', () => controller.select(''))
      const n42 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n42.setAttribute('viewBox', "0 0 24 24")
      n42.setAttribute('aria-hidden', "true")
      n42.setAttribute('data-icon', "")
      const n43 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n43.setAttribute('d', "M18 6 6 18")
      n42.append(n43)
      const n44 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n44.setAttribute('d', "m6 6 12 12")
      n42.append(n44)
      n41.append(n42)
      n33.append(n41)
      return { nodes: [n33], update: () => {
        attr(n33, 'aria-label', state.card?.label ?? '')
        attr(n33, 'data-below', state.card?.below ? '' : undefined)
        n33.style.setProperty('--x', text(state.card?.x ?? '0px'))
        n33.style.setProperty('--y', text(state.card?.y ?? '0px'))
        n35.data = text(state.card?.kind ?? '')
        n37.data = text(state.card?.label ?? '')
        n38show(Boolean(state.card?.detail))
      } }
    }, undefined)
    n0.append(n32)
    const n45 = document.createComment('if')
    const n45show = toggle(n45, () => {
      const n46 = document.createElement('small')
      n46.setAttribute('data-slot', "geojson-map-attribution")
      const n47 = document.createTextNode('')
      n46.append(n47)
      return { nodes: [n46], update: () => {
        n47.data = text(state.attribution)
      } }
    }, undefined)
    n0.append(n45)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-ready', state.ready ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3list(state.legend)
      n26show(Boolean(state.tip))
      n32show(Boolean(state.card))
      n45show(Boolean(state.attribution))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'geojson-map', controller: controller, agent: {'actions':{'select':'Open one feature: pass its id.','toggle':'Hide or show one kind of feature: pass the kind as in the legend.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','fitAll':'Fit every feature in view.'}} })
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

export function defineGeojsonMap(tag = 'us-geojson-map') {
  if (!customElements.get(tag)) customElements.define(tag, GeojsonMapElement)
}
