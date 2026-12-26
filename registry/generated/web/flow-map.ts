// Generated from registry/flow-map/flow-map.spec.mjs: edit the spec, then run `pnpm generate`.
// Places on a world map joined by arcs as thick as their flow, each with a light running along it: pointing at a place lights its routes and totals them, pointing at an arc shows its value.
// <us-flow-map>: set `geo`, `points`, `flows`, `object`, `projection`, `label`, `format` as properties, listen for  (the event's detail).
import { createFlowMap, type MapPoint, type MapFlow, type GeoInput, type MapProjection } from '@uispace/maps/flow-map'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FlowMapElement extends HTMLElement {

  #controller = createFlowMap({
    geo: undefined as unknown as GeoInput,
    points: [] as MapPoint[],
    flows: [] as MapFlow[],
    object: undefined,
    projection: undefined,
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

  #points: MapPoint[] = [] as MapPoint[]
  get points(): MapPoint[] { return this.#points }
  set points(value: MapPoint[]) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #flows: MapFlow[] = [] as MapFlow[]
  get flows(): MapFlow[] { return this.#flows }
  set flows(value: MapFlow[]) {
    this.#flows = value
    this.#controller.setFlows(value)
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
    n0.setAttribute('data-slot', "flow-map")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "flow-map-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "map")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('data-slot', "flow-map-svg")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    n3.setAttribute('data-slot', "flow-map-land")
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (l: any) => l.id, (l: any) => {
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      const update = (next: any) => {
        l = next
        attr(n5, 'd', l.d)
      }
      update(l)
      return { node: n5, update }
    })
    n3.append(n4)
    n2.append(n3)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (a: any) => a.id, (a: any) => {
      const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n7.setAttribute('data-slot', "flow-map-arc")
      const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n8.setAttribute('data-slot', "flow-map-hit")
      n7.append(n8)
      const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n9.setAttribute('data-slot', "flow-map-line")
      n9.setAttribute('pathLength', "100")
      n7.append(n9)
      const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n10.setAttribute('data-slot', "flow-map-light")
      n10.setAttribute('pathLength', "100")
      n7.append(n10)
      const update = (next: any) => {
        a = next
        attr(n7, 'data-index', a.index)
        attr(n7, 'data-lit', a.lit ? '' : undefined)
        attr(n7, 'data-dim', a.dim ? '' : undefined)
        n7.style.setProperty('--w', text(a.width))
        n7.style.setProperty('--speed', text(a.speed))
        n7.style.setProperty('--delay', text(a.delay))
        attr(n8, 'd', a.d)
        attr(n9, 'd', a.d)
        attr(n10, 'd', a.d)
      }
      update(a)
      return { node: n7, update }
    })
    n2.append(n6)
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (p: any) => p.id, (p: any) => {
      const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n12.setAttribute('data-slot', "flow-map-place")
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n13.setAttribute('data-slot', "flow-map-ring")
      n12.append(n13)
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n14.setAttribute('data-slot', "flow-map-dot")
      n12.append(n14)
      const n15 = document.createElement('text')
      n15.setAttribute('data-slot', "flow-map-label")
      const n16 = document.createTextNode('')
      n15.append(n16)
      n12.append(n15)
      const update = (next: any) => {
        p = next
        attr(n12, 'data-index', p.index)
        attr(n12, 'data-active', p.active ? '' : undefined)
        attr(n12, 'data-dim', p.dim ? '' : undefined)
        attr(n13, 'cx', p.x)
        attr(n13, 'cy', p.y)
        attr(n13, 'r', p.r)
        attr(n14, 'cx', p.x)
        attr(n14, 'cy', p.y)
        attr(n14, 'r', p.r)
        attr(n15, 'x', p.lx)
        attr(n15, 'y', p.y)
        attr(n15, 'text-anchor', p.anchor)
        n16.data = text(p.label)
      }
      update(p)
      return { node: n12, update }
    })
    n2.append(n11)
    n1.append(n2)
    const n17 = document.createComment('if')
    const n17show = toggle(n17, () => {
      const n18 = document.createElement('div')
      n18.setAttribute('data-slot', "flow-map-tip")
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('b')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      const n23 = document.createElement('span')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n18.append(n23)
      return { nodes: [n18], update: () => {
        attr(n18, 'data-below', state.tip?.below ? '' : undefined)
        n18.style.setProperty('--x', text(state.tip?.x ?? '0%'))
        n18.style.setProperty('--y', text(state.tip?.y ?? '0%'))
        n20.data = text(state.tip?.label ?? '')
        n22.data = text(state.tip?.value ?? '')
        n24.data = text(state.tip?.note ?? '')
      } }
    }, undefined)
    n1.append(n17)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-shown', state.shown ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n1.style.setProperty('--ratio', text(state.ratio))
      attr(n2, 'viewBox', state.box)
      n4list(state.land)
      n6list(state.arcs)
      n11list(state.places)
      n17show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-map', controller: controller, agent: {'actions':{'highlight':'Light one flow by its index; -1 clears it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFlowMap(tag = 'us-flow-map') {
  if (!customElements.get(tag)) customElements.define(tag, FlowMapElement)
}
