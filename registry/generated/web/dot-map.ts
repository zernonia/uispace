// Generated from registry/dot-map/dot-map.spec.mjs: edit the spec, then run `pnpm generate`.
// The land as a grid of dots with places glowing on it, each sized by its value and breathing: pointing at one shows its value, the busiest are listed beside the map, and a place that grows flashes.
// <us-dot-map>: set `geo`, `points`, `object`, `projection`, `spacing`, `top`, `label`, `format` as properties, listen for  (the event's detail).
import { createDotMap, type MapPoint, type GeoInput, type MapProjection } from '@uispace/maps/dot-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class DotMapElement extends HTMLElement {

  #controller = createDotMap({
    geo: undefined as unknown as GeoInput,
    points: undefined,
    object: undefined,
    projection: undefined,
    spacing: undefined,
    top: undefined,
    label: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #geo: GeoInput = undefined as unknown as GeoInput
  get geo(): GeoInput { return this.#geo }
  set geo(value: GeoInput) {
    this.#geo = value
    this.#controller.setGeo(value)
  }

  #points?: MapPoint[]
  get points(): MapPoint[] | undefined { return this.#points }
  set points(value: MapPoint[] | undefined) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #object?: string
  get object(): string | undefined { return this.#object }
  set object(value: string | undefined) {
    this.#object = value
    this.#controller.setObject(value)
  }

  #projection?: MapProjection
  get projection(): MapProjection | undefined { return this.#projection }
  set projection(value: MapProjection | undefined) {
    this.#projection = value
    this.#controller.setProjection(value)
  }

  #spacing?: number
  get spacing(): number | undefined { return this.#spacing }
  set spacing(value: number | undefined) {
    this.#spacing = value
    this.#controller.setSpacing(value)
  }

  #top?: number
  get top(): number | undefined { return this.#top }
  set top(value: number | undefined) {
    this.#top = value
    this.#controller.setTop(value)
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

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "dot-map")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dot-map-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "map")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('data-slot', "dot-map-svg")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n3.setAttribute('data-slot', "dot-map-dots")
    n2.append(n3)
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (p: any) => p.key, (p: any) => {
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n5.setAttribute('data-slot', "dot-map-place")
      const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n6.setAttribute('data-slot', "dot-map-hit")
      n6.setAttribute('r', "12")
      n5.append(n6)
      const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n7.setAttribute('data-slot', "dot-map-ring")
      n5.append(n7)
      const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n8.setAttribute('data-slot', "dot-map-dot")
      n5.append(n8)
      const update = (next: any) => {
        p = next
        attr(n5, 'data-index', p.index)
        attr(n5, 'data-active', p.active ? '' : undefined)
        attr(n5, 'data-flash', p.flash ? '' : undefined)
        n5.style.setProperty('--delay', text(p.delay))
        attr(n6, 'cx', p.x)
        attr(n6, 'cy', p.y)
        attr(n7, 'cx', p.x)
        attr(n7, 'cy', p.y)
        attr(n7, 'r', p.r)
        attr(n8, 'cx', p.x)
        attr(n8, 'cy', p.y)
        attr(n8, 'r', p.r)
      }
      update(p)
      return { node: n5, update }
    })
    n2.append(n4)
    n1.append(n2)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "dot-map-tip")
      n10.setAttribute('aria-hidden', "true")
      const n11 = document.createElement('small')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n10.append(n13)
      return { nodes: [n10], update: () => {
        attr(n10, 'data-below', state.tip?.below ? '' : undefined)
        n10.style.setProperty('--x', text(state.tip?.x ?? '0%'))
        n10.style.setProperty('--y', text(state.tip?.y ?? '0%'))
        n12.data = text(state.tip?.label ?? '')
        n14.data = text(state.tip?.value ?? '')
      } }
    }, undefined)
    n1.append(n9)
    n0.append(n1)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('figcaption')
      n16.setAttribute('data-slot', "dot-map-side")
      const n17 = document.createElement('p')
      const n18 = document.createElement('small')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('b')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n17.append(n20)
      n16.append(n17)
      const n22 = document.createElement('ol')
      const n23 = document.createComment('each')
      const n23list = keyed(n23, (r: any) => r.id, (r: any) => {
        const n24 = document.createElement('li')
        const n25 = document.createElement('span')
        const n26 = document.createTextNode('')
        n25.append(n26)
        n24.append(n25)
        const n27 = document.createElement('b')
        const n28 = document.createTextNode('')
        n27.append(n28)
        n24.append(n27)
        const update = (next: any) => {
          r = next
          attr(n24, 'data-active', r.active ? '' : undefined)
          n24.style.setProperty('--share', text(r.share))
          n26.data = text(r.label)
          n28.data = text(r.value)
        }
        update(r)
        return { node: n24, update }
      })
      n22.append(n23)
      n16.append(n22)
      return { nodes: [n16], update: () => {
        n19.data = text(state.label)
        n21.data = text(state.total)
        n23list(state.ranked)
      } }
    }, undefined)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-shown', state.shown ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n1.style.setProperty('--ratio', text(state.ratio))
      attr(n2, 'viewBox', state.box)
      attr(n3, 'd', state.dots)
      n4list(state.places)
      n9show(Boolean(state.tip))
      n15show(Boolean(state.ranked.length))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dot-map', controller: controller, agent: {'actions':{'highlight':'Show one place’s value by its index; -1 clears it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDotMap(tag = 'us-dot-map') {
  if (!customElements.get(tag)) customElements.define(tag, DotMapElement)
}
