// Generated from registry/gauge-chart/gauge-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.
// <us-gauge-chart>: set `value`, `min`, `max`, `label`, `zones`, `format` as properties, listen for  (the event's detail).
import { createGaugeChart, type GaugeZone } from '@uispace/core/gauge-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class GaugeChartElement extends HTMLElement {

  #controller = createGaugeChart({
    value: undefined as unknown as number,
    min: undefined,
    max: undefined,
    label: undefined,
    zones: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #value: number = undefined as unknown as number
  get value(): number { return this.#value }
  set value(value: number) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #min?: number
  get min(): number | undefined { return this.#min }
  set min(value: number | undefined) {
    this.#min = value
    this.#controller.setMin(value)
  }

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #zones?: GaugeZone[]
  get zones(): GaugeZone[] | undefined { return this.#zones }
  set zones(value: GaugeZone[] | undefined) {
    this.#zones = value
    this.#controller.setZones(value)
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
    n0.setAttribute('data-slot', "gauge-chart")
    n0.setAttribute('role', "meter")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n1.setAttribute('data-slot', "gauge-chart-svg")
    n1.setAttribute('viewBox', "0 0 200 112")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n2.setAttribute('data-slot', "gauge-chart-track")
    n2.setAttribute('d', "M20,100 A80,80 0 0 1 180,100")
    n1.append(n2)
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (z: any) => z.id, (z: any) => {
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n4.setAttribute('data-slot', "gauge-chart-zone")
      n4.setAttribute('d', "M6,100 A94,94 0 0 1 194,100")
      n4.setAttribute('pathLength', "100")
      const update = (next: any) => {
        z = next
        attr(n4, 'data-tone', z.tone)
        attr(n4, 'stroke-dasharray', z.dash)
        attr(n4, 'stroke-dashoffset', z.offset)
      }
      update(z)
      return { node: n4, update }
    })
    n1.append(n3)
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n5.setAttribute('data-slot', "gauge-chart-fill")
    n5.setAttribute('d', "M20,100 A80,80 0 0 1 180,100")
    n5.setAttribute('pathLength', "100")
    n1.append(n5)
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    n6.setAttribute('data-slot', "gauge-chart-needle")
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'line')
    n7.setAttribute('x1', "100")
    n7.setAttribute('y1', "100")
    n7.setAttribute('x2', "100")
    n7.setAttribute('y2', "34")
    n6.append(n7)
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n8.setAttribute('cx', "100")
    n8.setAttribute('cy', "100")
    n8.setAttribute('r', "7")
    n6.append(n8)
    n1.append(n6)
    n0.append(n1)
    const n9 = document.createElement('div')
    n9.setAttribute('data-slot', "gauge-chart-readout")
    n9.setAttribute('aria-hidden', "true")
    const n10 = document.createElement('b')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('small')
      const n14 = document.createTextNode('')
      n13.append(n14)
      return { nodes: [n13], update: () => {
        n14.data = text(state.label)
      } }
    }, undefined)
    n9.append(n12)
    n0.append(n9)
    const n15 = document.createElement('div')
    n15.setAttribute('data-slot', "gauge-chart-range")
    n15.setAttribute('aria-hidden', "true")
    const n16 = document.createElement('span')
    const n17 = document.createTextNode('')
    n16.append(n17)
    n15.append(n16)
    const n18 = document.createElement('span')
    const n19 = document.createTextNode('')
    n18.append(n19)
    n15.append(n18)
    n0.append(n15)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.label || 'Gauge')
      attr(n0, 'aria-valuenow', state.valueNow)
      attr(n0, 'aria-valuemin', state.valueMin)
      attr(n0, 'aria-valuemax', state.valueMax)
      attr(n0, 'aria-valuetext', state.valueText)
      attr(n0, 'data-tone', state.tone)
      attr(n0, 'class', (this.className || undefined))
      n3list(state.arcs)
      attr(n5, 'stroke-dasharray', state.fill)
      n6.style.setProperty('--a', text(state.angle))
      n11.data = text(state.text)
      n12show(Boolean(state.label))
      n17.data = text(state.min)
      n19.data = text(state.max)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'gauge-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineGaugeChart(tag = 'us-gauge-chart') {
  if (!customElements.get(tag)) customElements.define(tag, GaugeChartElement)
}
