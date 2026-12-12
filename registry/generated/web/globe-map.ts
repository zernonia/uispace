// Generated from registry/globe-map/globe-map.spec.mjs: edit the spec, then run `pnpm generate`.
// An orthographic Earth that turns slowly by itself: drag to spin it and fling to let it coast, places breathe on its face, arcs follow great circles with a light running along them, and choosing a place turns the globe to face it.
// <uv-globe-map>: set `geo`, `markers`, `arcs`, `object`, `still`, `speed`, `format` as properties, listen for "select" (the event's detail).
import { createGlobeMap, type MapPoint, type GlobeArc, type GeoInput } from '@uiverse/core/globe-map'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class GlobeMapElement extends HTMLElement {

  #given?: Node[]
  #controller = createGlobeMap({
    geo: undefined as unknown as GeoInput,
    markers: undefined,
    arcs: undefined,
    object: undefined,
    still: undefined,
    speed: undefined,
    format: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void

  #geo: GeoInput = undefined as unknown as GeoInput
  get geo(): GeoInput { return this.#geo }
  set geo(value: GeoInput) {
    this.#geo = value
    this.#controller.setGeo(value)
  }

  #markers?: MapPoint[]
  get markers(): MapPoint[] | undefined { return this.#markers }
  set markers(value: MapPoint[] | undefined) {
    this.#markers = value
    this.#controller.setMarkers(value)
  }

  #arcs?: GlobeArc[]
  get arcs(): GlobeArc[] | undefined { return this.#arcs }
  set arcs(value: GlobeArc[] | undefined) {
    this.#arcs = value
    this.#controller.setArcs(value)
  }

  #object?: string
  get object(): string | undefined { return this.#object }
  set object(value: string | undefined) {
    this.#object = value
    this.#controller.setObject(value)
  }

  #still?: boolean
  get still(): boolean | undefined { return this.#still }
  set still(value: boolean | undefined) {
    this.#still = value
    this.#controller.setStill(value)
  }

  #speed?: number
  get speed(): number | undefined { return this.#speed }
  set speed(value: number | undefined) {
    this.#speed = value
    this.#controller.setSpeed(value)
  }

  #format?: Intl.NumberFormatOptions
  get format(): Intl.NumberFormatOptions | undefined { return this.#format }
  set format(value: Intl.NumberFormatOptions | undefined) {
    this.#format = value
    this.#controller.setFormat(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "globe-map")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "globe-map-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "img")
    const n2 = document.createElement('canvas')
    n2.setAttribute('data-slot', "globe-map-canvas")
    n2.setAttribute('aria-hidden', "true")
    n1.append(n2)
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "globe-map-tip")
      n4.setAttribute('aria-hidden', "true")
      const n5 = document.createElement('small')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n4.append(n5)
      const n7 = document.createComment('if')
      const n7show = toggle(n7, () => {
        const n8 = document.createElement('b')
        const n9 = document.createTextNode('')
        n8.append(n9)
        return { nodes: [n8], update: () => {
          n9.data = text(state.tip?.value ?? '')
        } }
      }, undefined)
      n4.append(n7)
      return { nodes: [n4], update: () => {
        attr(n4, 'data-below', state.tip?.below ? '' : undefined)
        n4.style.setProperty('--x', text(state.tip?.x ?? '0%'))
        n4.style.setProperty('--y', text(state.tip?.y ?? '0%'))
        n6.data = text(state.tip?.label ?? '')
        n7show(Boolean(state.tip?.value))
      } }
    }, undefined)
    n1.append(n3)
    n0.append(n1)
    const n10 = document.createElement('ul')
    n10.setAttribute('data-slot', "globe-map-places")
    n10.setAttribute('aria-label', "Places")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (m: any) => m.id, (m: any) => {
      const n12 = document.createElement('li')
      const n13 = document.createElement('button')
      n13.setAttribute('type', "button")
      n13.setAttribute('data-slot', "globe-map-place")
      n13.addEventListener('click', () => controller.focus(m.id))
      const n14 = document.createElement('i')
      n14.setAttribute('aria-hidden', "true")
      n13.append(n14)
      const n15 = document.createElement('span')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n13.append(n15)
      const n17 = document.createComment('if')
      const n17show = toggle(n17, () => {
        const n18 = document.createElement('b')
        const n19 = document.createTextNode('')
        n18.append(n19)
        return { nodes: [n18], update: () => {
          n19.data = text(m.value)
        } }
      }, undefined)
      n13.append(n17)
      n12.append(n13)
      const update = (next: any) => {
        m = next
        attr(n13, 'aria-pressed', m.selected ? 'true' : 'false')
        attr(n13, 'data-active', m.active ? '' : undefined)
        n16.data = text(m.label)
        n17show(Boolean(m.value))
      }
      update(m)
      return { node: n12, update }
    })
    n10.append(n11)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-dragging', state.dragging ? '' : undefined)
      attr(n1, 'aria-label', state.summary)
      n3show(Boolean(state.tip))
      n11list(state.markers)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineGlobeMap(tag = 'uv-globe-map') {
  if (!customElements.get(tag)) customElements.define(tag, GlobeMapElement)
}
