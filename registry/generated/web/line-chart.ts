// Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
// <us-line-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createLineChart, type ChartDatum } from '@uispace/core/line-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class LineChartElement extends HTMLElement {

  #controller = createLineChart({
    data: [] as ChartDatum[],
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: ChartDatum[] = [] as ChartDatum[]
  get data(): ChartDatum[] { return this.#data }
  set data(value: ChartDatum[]) {
    this.#data = value
    this.#controller.setData(value)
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
    n0.setAttribute('data-slot', "line-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "line-chart-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "chart")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (tick: any) => tick.id, (tick: any) => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "line-chart-tick")
      n3.setAttribute('aria-hidden', "true")
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        tick = next
        n3.style.setProperty('--y', text(tick.y + '%'))
        n4.data = text(tick.label)
      }
      update(tick)
      return { node: n3, update }
    })
    n1.append(n2)
    const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n5.setAttribute('data-slot', "line-chart-svg")
    n5.setAttribute('viewBox', "0 0 600 240")
    n5.setAttribute('preserveAspectRatio', "none")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient')
    n7.setAttribute('x1', "0")
    n7.setAttribute('y1', "0")
    n7.setAttribute('x2', "0")
    n7.setAttribute('y2', "1")
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
    n8.setAttribute('data-slot', "line-chart-stop-top")
    n8.setAttribute('offset', "0")
    n7.append(n8)
    const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
    n9.setAttribute('data-slot', "line-chart-stop-bottom")
    n9.setAttribute('offset', "1")
    n7.append(n9)
    n6.append(n7)
    n5.append(n6)
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n10.setAttribute('data-slot', "line-chart-area")
    n5.append(n10)
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n11.setAttribute('data-slot', "line-chart-line")
    n5.append(n11)
    n1.append(n5)
    const n12 = document.createComment('if')
    const n12show = toggle(n12, () => {
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "line-chart-cursor")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createElement('span')
      n14.setAttribute('data-slot', "line-chart-dot")
      n13.append(n14)
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "line-chart-tip")
      const n16 = document.createElement('small')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      n13.append(n15)
      return { nodes: [n13], update: () => {
        n13.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n13.style.setProperty('--y', text((state.tip?.y ?? 0) + '%'))
        n17.data = text(state.tip?.label ?? '')
        n19.data = text(state.tip?.value ?? '')
      } }
    }, undefined)
    n1.append(n12)
    n0.append(n1)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "line-chart-labels")
    n20.setAttribute('aria-hidden', "true")
    const n21 = document.createComment('each')
    const n21list = keyed(n21, (l: any) => l.id, (l: any) => {
      const n22 = document.createElement('span')
      n22.setAttribute('data-slot', "line-chart-label")
      const n23 = document.createTextNode('')
      n22.append(n23)
      const update = (next: any) => {
        l = next
        n22.style.setProperty('--x', text(l.x + '%'))
        n23.data = text(l.label)
      }
      update(l)
      return { node: n22, update }
    })
    n20.append(n21)
    n0.append(n20)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n2list(state.ticks)
      attr(n7, 'id', state.grad)
      attr(n10, 'd', state.area)
      attr(n10, 'fill', state.fill)
      attr(n11, 'd', state.line)
      n12show(Boolean(state.tip))
      n21list(state.labels)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'line-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineLineChart(tag = 'us-line-chart') {
  if (!customElements.get(tag)) customElements.define(tag, LineChartElement)
}
