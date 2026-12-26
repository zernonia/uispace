// Generated from registry/tile-map/tile-map.spec.mjs: edit the spec, then run `pnpm generate`.
// A real street map you can drag, pinch and turn (MapLibre on CARTO basemaps, light or dark with the page) with markers on it: choosing one flies to it and opens its card, and the buttons zoom, point north again and fit every marker in view.
// <us-tile-map>: set `markers`, `center`, `zoom`, `selected`, `mapStyle` as properties, listen for "select", "viewportchange", "mapload" (the event's detail).
import { createTileMap, type MapMarker, type LngLat } from '@uispace/maps/tile-map'
import { attr, text, toggle } from '@uispace/web/render'

export class TileMapElement extends HTMLElement {

  #controller = createTileMap({
    markers: undefined,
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

  #markers?: MapMarker[]
  get markers(): MapMarker[] | undefined { return this.#markers }
  set markers(value: MapMarker[] | undefined) {
    this.#markers = value
    this.#controller.setMarkers(value)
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
    n0.setAttribute('data-slot', "tile-map")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "tile-map-canvas")
    n0.append(n1)
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "tile-map-controls")
    const n3 = document.createElement('button')
    n3.setAttribute('type', "button")
    n3.setAttribute('aria-label', "Zoom in")
    n3.addEventListener('click', () => controller.zoomIn())
    const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n4.setAttribute('viewBox', "0 0 24 24")
    n4.setAttribute('aria-hidden', "true")
    n4.setAttribute('data-icon', "")
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n5.setAttribute('d', "M12 5v14")
    n4.append(n5)
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n6.setAttribute('d', "M5 12h14")
    n4.append(n6)
    n3.append(n4)
    n2.append(n3)
    const n7 = document.createElement('button')
    n7.setAttribute('type', "button")
    n7.setAttribute('aria-label', "Zoom out")
    n7.addEventListener('click', () => controller.zoomOut())
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n8.setAttribute('viewBox', "0 0 24 24")
    n8.setAttribute('aria-hidden', "true")
    n8.setAttribute('data-icon', "")
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n9.setAttribute('d', "M5 12h14")
    n8.append(n9)
    n7.append(n8)
    n2.append(n7)
    const n10 = document.createElement('button')
    n10.setAttribute('type', "button")
    n10.setAttribute('data-slot', "tile-map-compass")
    n10.setAttribute('aria-label', "Point north")
    n10.addEventListener('click', () => controller.north())
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n11.setAttribute('viewBox', "0 0 24 24")
    n11.setAttribute('aria-hidden', "true")
    n11.setAttribute('data-icon', "")
    const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n12.setAttribute('d', "M12 3 16 12H8Z")
    n11.append(n12)
    const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n13.setAttribute('d', "M8 12h8l-4 9Z")
    n11.append(n13)
    n10.append(n11)
    n2.append(n10)
    const n14 = document.createElement('button')
    n14.setAttribute('type', "button")
    n14.setAttribute('aria-label', "Show all places")
    n14.addEventListener('click', () => controller.fitAll())
    const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n15.setAttribute('viewBox', "0 0 24 24")
    n15.setAttribute('aria-hidden', "true")
    n15.setAttribute('data-icon', "")
    const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n16.setAttribute('d', "M3 8V3h5")
    n15.append(n16)
    const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n17.setAttribute('d', "M21 8V3h-5")
    n15.append(n17)
    const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n18.setAttribute('d', "M3 16v5h5")
    n15.append(n18)
    const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n19.setAttribute('d', "M21 16v5h-5")
    n15.append(n19)
    n14.append(n15)
    n2.append(n14)
    n0.append(n2)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "tile-map-card")
      n21.setAttribute('role', "group")
      const n22 = document.createElement('b')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createComment('if')
      const n24show = toggle(n24, () => {
        const n25 = document.createElement('small')
        const n26 = document.createTextNode('')
        n25.append(n26)
        return { nodes: [n25], update: () => {
          n26.data = text(state.card?.detail ?? '')
        } }
      }, undefined)
      n21.append(n24)
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "tile-map-close")
      n27.setAttribute('aria-label', "Close")
      n27.addEventListener('click', () => controller.select(''))
      const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n28.setAttribute('viewBox', "0 0 24 24")
      n28.setAttribute('aria-hidden', "true")
      n28.setAttribute('data-icon', "")
      const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n29.setAttribute('d', "M18 6 6 18")
      n28.append(n29)
      const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n30.setAttribute('d', "m6 6 12 12")
      n28.append(n30)
      n27.append(n28)
      n21.append(n27)
      return { nodes: [n21], update: () => {
        attr(n21, 'aria-label', state.card?.label ?? '')
        attr(n21, 'data-below', state.card?.below ? '' : undefined)
        n21.style.setProperty('--x', text(state.card?.x ?? '0px'))
        n21.style.setProperty('--y', text(state.card?.y ?? '0px'))
        n23.data = text(state.card?.label ?? '')
        n24show(Boolean(state.card?.detail))
      } }
    }, undefined)
    n0.append(n20)
    const n31 = document.createComment('if')
    const n31show = toggle(n31, () => {
      const n32 = document.createElement('small')
      n32.setAttribute('data-slot', "tile-map-attribution")
      const n33 = document.createTextNode('')
      n32.append(n33)
      return { nodes: [n32], update: () => {
        n33.data = text(state.attribution)
      } }
    }, undefined)
    n0.append(n31)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-ready', state.ready ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.toggleAttribute('disabled', Boolean(state.zoomedIn))
      n7.toggleAttribute('disabled', Boolean(state.zoomedOut))
      attr(n10, 'data-rotated', state.rotated ? '' : undefined)
      n10.style.setProperty('--bearing', text(state.bearing))
      n20show(Boolean(state.card))
      n31show(Boolean(state.attribution))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'tile-map', controller: controller, agent: {'actions':{'select':'Open one place: pass its id.','zoomIn':'Zoom in.','zoomOut':'Zoom out.','north':'Point the map north again.','fitAll':'Fit every place in view.'}} })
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

export function defineTileMap(tag = 'us-tile-map') {
  if (!customElements.get(tag)) customElements.define(tag, TileMapElement)
}
