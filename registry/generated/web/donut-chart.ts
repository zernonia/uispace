// Generated from registry/donut-chart/donut-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.
// <us-donut-chart>: set `data`, `label`, `format` as properties, listen for  (the event's detail).
import { createDonutChart, type DonutDatum } from '@uispace/core/donut-chart'
import { attr, keyed, text } from '@uispace/web/render'

export class DonutChartElement extends HTMLElement {

  #controller = createDonutChart({
    data: [] as DonutDatum[],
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

  #data: DonutDatum[] = [] as DonutDatum[]
  get data(): DonutDatum[] { return this.#data }
  set data(value: DonutDatum[]) {
    this.#data = value
    this.#controller.setData(value)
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
    n0.setAttribute('data-slot', "donut-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "donut-chart-ring")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('viewBox', "0 0 100 100")
    n2.setAttribute('role', "img")
    const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    n3.setAttribute('data-slot', "donut-chart-track")
    n3.setAttribute('cx', "50")
    n3.setAttribute('cy', "50")
    n3.setAttribute('r', "40")
    n2.append(n3)
    const n4 = document.createComment('each')
    const n4list = keyed(n4, (seg: any) => seg.id, (seg: any) => {
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n5.setAttribute('data-slot', "donut-chart-segment")
      n5.setAttribute('role', "presentation")
      n5.setAttribute('cx', "50")
      n5.setAttribute('cy', "50")
      n5.setAttribute('r', "40")
      n5.addEventListener('pointerenter', () => controller.focus(seg.id))
      n5.addEventListener('pointerleave', () => controller.focus(null))
      const update = (next: any) => {
        seg = next
        attr(n5, 'stroke-dasharray', seg.dash)
        attr(n5, 'stroke-dashoffset', seg.offset)
        attr(n5, 'data-active', seg.active ? '' : undefined)
        attr(n5, 'data-dim', seg.dim ? '' : undefined)
        n5.style.setProperty('--seg-color', text(seg.color))
      }
      update(seg)
      return { node: n5, update }
    })
    n2.append(n4)
    n1.append(n2)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "donut-chart-center")
    n6.setAttribute('aria-hidden', "true")
    const n7 = document.createElement('b')
    const n8 = document.createTextNode('')
    n7.append(n8)
    n6.append(n7)
    const n9 = document.createElement('small')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n6.append(n9)
    n1.append(n6)
    n0.append(n1)
    const n11 = document.createElement('ul')
    n11.setAttribute('data-slot', "donut-chart-legend")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (seg: any) => seg.id, (seg: any) => {
      const n13 = document.createElement('li')
      const n14 = document.createElement('button')
      n14.setAttribute('type', "button")
      n14.setAttribute('data-slot', "donut-chart-key")
      n14.addEventListener('pointerenter', () => controller.focus(seg.id))
      n14.addEventListener('pointerleave', () => controller.focus(null))
      n14.addEventListener('focus', () => controller.focus(seg.id))
      n14.addEventListener('blur', () => controller.focus(null))
      const n15 = document.createElement('i')
      n15.setAttribute('aria-hidden', "true")
      n14.append(n15)
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n14.append(n16)
      const n18 = document.createElement('small')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n14.append(n18)
      n13.append(n14)
      const update = (next: any) => {
        seg = next
        attr(n14, 'data-dim', seg.dim ? '' : undefined)
        n14.style.setProperty('--seg-color', text(seg.color))
        n17.data = text(seg.label)
        n19.data = text(seg.share)
      }
      update(seg)
      return { node: n13, update }
    })
    n11.append(n12)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'aria-label', state.summary)
      n4list(state.segments)
      n8.data = text(state.center)
      n10.data = text(state.caption)
      n12list(state.segments)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'donut-chart', controller: controller, agent: {'actions':{'focus':'Lift one segment and show its share: pass its id, or null to clear.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDonutChart(tag = 'us-donut-chart') {
  if (!customElements.get(tag)) customElements.define(tag, DonutChartElement)
}
