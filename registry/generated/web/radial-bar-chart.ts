// Generated from registry/radial-bar-chart/radial-bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.
// <us-radial-bar-chart>: set `data`, `max`, `label`, `format` as properties, listen for  (the event's detail).
import { createRadialBarChart, type RadialDatum } from '@uispace/core/radial-bar-chart'
import { attr, keyed, text } from '@uispace/web/render'

export class RadialBarChartElement extends HTMLElement {

  #controller = createRadialBarChart({
    data: [] as RadialDatum[],
    max: undefined,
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

  #data: RadialDatum[] = [] as RadialDatum[]
  get data(): RadialDatum[] { return this.#data }
  set data(value: RadialDatum[]) {
    this.#data = value
    this.#controller.setData(value)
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
    n0.setAttribute('data-slot', "radial-bar-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "radial-bar-chart-plot")
    n1.setAttribute('role', "img")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('data-slot', "radial-bar-chart-svg")
    n2.setAttribute('viewBox', "0 0 200 200")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (r: any) => r.id, (r: any) => {
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n4.setAttribute('data-slot', "radial-bar-chart-ring")
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n5.setAttribute('data-slot', "radial-bar-chart-track")
      n5.setAttribute('cx', "100")
      n5.setAttribute('cy', "100")
      n4.append(n5)
      const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n6.setAttribute('data-slot', "radial-bar-chart-arc")
      n6.setAttribute('cx', "100")
      n6.setAttribute('cy', "100")
      n4.append(n6)
      const update = (next: any) => {
        r = next
        attr(n4, 'data-active', r.active ? '' : undefined)
        attr(n4, 'data-dim', r.dim ? '' : undefined)
        n4.style.setProperty('--c', text(r.color))
        attr(n5, 'r', r.r)
        attr(n5, 'stroke-width', r.width)
        attr(n5, 'stroke-dasharray', r.track)
        attr(n6, 'r', r.r)
        attr(n6, 'stroke-width', r.width)
        attr(n6, 'stroke-dasharray', r.dash)
      }
      update(r)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "radial-bar-chart-center")
    n7.setAttribute('aria-hidden', "true")
    const n8 = document.createElement('b')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('small')
    const n11 = document.createTextNode('')
    n10.append(n11)
    n7.append(n10)
    n1.append(n7)
    n0.append(n1)
    const n12 = document.createElement('ul')
    n12.setAttribute('data-slot', "radial-bar-chart-legend")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (r: any) => r.id, (r: any) => {
      const n14 = document.createElement('li')
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.setAttribute('data-slot', "radial-bar-chart-entry")
      n15.addEventListener('pointerenter', () => controller.highlight(r.id))
      n15.addEventListener('pointerleave', () => controller.highlight(null))
      n15.addEventListener('focus', () => controller.highlight(r.id))
      n15.addEventListener('blur', () => controller.highlight(null))
      const n16 = document.createElement('i')
      n16.setAttribute('aria-hidden', "true")
      n15.append(n16)
      const n17 = document.createElement('span')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n15.append(n17)
      const n19 = document.createElement('b')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n15.append(n19)
      const n21 = document.createElement('small')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n15.append(n21)
      n14.append(n15)
      const update = (next: any) => {
        r = next
        attr(n15, 'data-active', r.active ? '' : undefined)
        n15.style.setProperty('--c', text(r.color))
        n18.data = text(r.label)
        n20.data = text(r.value)
        n22.data = text(r.share)
      }
      update(r)
      return { node: n14, update }
    })
    n12.append(n13)
    n0.append(n12)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n3list(state.rings)
      n9.data = text(state.center)
      n11.data = text(state.caption)
      n13list(state.rings)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'radial-bar-chart', controller: controller, agent: {'actions':{'highlight':'Lift one ring and show its value: pass its label, or null to clear.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRadialBarChart(tag = 'us-radial-bar-chart') {
  if (!customElements.get(tag)) customElements.define(tag, RadialBarChartElement)
}
