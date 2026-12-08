// Generated from registry/line-chart/line-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.
// <uv-line-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createLineChart, type ChartDatum } from '@uiverse/core/line-chart'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class LineChartElement extends HTMLElement {

  #given?: Node[]
  #controller = createLineChart({
    data: [] as ChartDatum[],
    format: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "line-chart")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "line-chart-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "img")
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
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n6.setAttribute('data-slot', "line-chart-area")
    n5.append(n6)
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n7.setAttribute('data-slot', "line-chart-line")
    n5.append(n7)
    n1.append(n5)
    const n8 = document.createComment('if')
    const n8show = toggle(n8, () => {
      const n9 = document.createElement('div')
      n9.setAttribute('data-slot', "line-chart-cursor")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "line-chart-dot")
      n9.append(n10)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "line-chart-tip")
      const n12 = document.createElement('small')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      n9.append(n11)
      return { nodes: [n9], update: () => {
        n9.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n9.style.setProperty('--y', text((state.tip?.y ?? 0) + '%'))
        n13.data = text(state.tip?.label ?? '')
        n15.data = text(state.tip?.value ?? '')
      } }
    }, undefined)
    n1.append(n8)
    n0.append(n1)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "line-chart-labels")
    n16.setAttribute('aria-hidden', "true")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (l: any) => l.id, (l: any) => {
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "line-chart-label")
      const n19 = document.createTextNode('')
      n18.append(n19)
      const update = (next: any) => {
        l = next
        n18.style.setProperty('--x', text(l.x + '%'))
        n19.data = text(l.label)
      }
      update(l)
      return { node: n18, update }
    })
    n16.append(n17)
    n0.append(n16)
    const update = () => {
      state = controller.getState()
      attr(n1, 'aria-label', state.summary)
      n2list(state.ticks)
      attr(n6, 'd', state.area)
      attr(n7, 'd', state.line)
      n8show(Boolean(state.tip))
      n17list(state.labels)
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

export function defineLineChart(tag = 'uv-line-chart') {
  if (!customElements.get(tag)) customElements.define(tag, LineChartElement)
}
