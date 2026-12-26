// Generated from registry/analytics-card/analytics-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A compact card with one headline number and its change, over a small dot map of where it comes from.
// <us-analytics-card>: set `label`, `value`, `previous`, `period`, `geo`, `points` as properties, listen for  (the event's detail).
import { createAnalyticsCard, type MapPoint, type GeoInput } from '@uispace/maps/blocks/analytics-card'
import { attr, text, toggle } from '@uispace/web/render'
import { defineDotMap } from './dot-map'

export class AnalyticsCardElement extends HTMLElement {

  #controller = createAnalyticsCard({
    label: undefined,
    value: undefined as unknown as number,
    previous: undefined,
    period: undefined,
    geo: undefined as unknown as GeoInput,
    points: [] as MapPoint[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #value: number = undefined as unknown as number
  get value(): number { return this.#value }
  set value(value: number) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #previous?: number
  get previous(): number | undefined { return this.#previous }
  set previous(value: number | undefined) {
    this.#previous = value
    this.#controller.setPrevious(value)
  }

  #period?: string
  get period(): string | undefined { return this.#period }
  set period(value: string | undefined) {
    this.#period = value
    this.#controller.setPeriod(value)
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

  connectedCallback() {
    if (this.#unsubscribe) return
    defineDotMap()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('article')
    n0.setAttribute('data-slot', "analytics-card")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "analytics-card-head")
    const n2 = document.createElement('small')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createElement('b')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n4.append(n5)
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "analytics-card-delta")
      const n9 = document.createElement('span')
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "sr-only")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n8.append(n11)
      return { nodes: [n8], update: () => {
        attr(n8, 'data-dir', state.dir)
        n10.data = text(state.delta)
        n12.data = text(state.deltaText)
      } }
    }, undefined)
    n4.append(n7)
    n1.append(n4)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('small')
      n14.setAttribute('data-slot', "analytics-card-period")
      const n15 = document.createTextNode("vs ")
      n14.append(n15)
      const n16 = document.createTextNode('')
      n14.append(n16)
      const n17 = document.createTextNode(" · ")
      n14.append(n17)
      const n18 = document.createTextNode('')
      n14.append(n18)
      return { nodes: [n14], update: () => {
        n16.data = text(state.period)
        n18.data = text(state.places)
      } }
    }, undefined)
    n1.append(n13)
    n0.append(n1)
    const n19 = document.createElement('div')
    n19.setAttribute('data-slot', "analytics-card-map")
    const n20 = document.createElement('us-dot-map') as any
    n19.append(n20)
    n0.append(n19)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.label)
      n6.data = text(state.value)
      n7show(Boolean(state.delta))
      n13show(Boolean(state.period))
      if (n20.geo !== (state.geo)) n20.geo = state.geo
      if (n20.points !== (state.points)) n20.points = state.points
      if (n20.top !== (0)) n20.top = 0
      if (n20.spacing !== (11)) n20.spacing = 11
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'analytics-card', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAnalyticsCard(tag = 'us-analytics-card') {
  if (!customElements.get(tag)) customElements.define(tag, AnalyticsCardElement)
}
