// Generated from registry/bar-chart/bar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars that grow in one after another on a rounded scale, with the value over the bar you point at.
// <us-bar-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createBarChart, type ChartDatum } from '@uispace/core/bar-chart'
import { attr, keyed, text } from '@uispace/web/render'

export class BarChartElement extends HTMLElement {

  #controller = createBarChart({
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
    n0.setAttribute('data-slot', "bar-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "bar-chart-grid")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (tick: any) => tick.id, (tick: any) => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "bar-chart-tick")
      const n4 = document.createTextNode('')
      n3.append(n4)
      const update = (next: any) => {
        tick = next
        n4.data = text(tick.label)
      }
      update(tick)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "bar-chart-bars")
    n5.setAttribute('role', "list")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (bar: any) => bar.id, (bar: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "bar-chart-col")
      n7.setAttribute('role', "listitem")
      n7.setAttribute('tabindex', "0")
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "bar-chart-bar")
      n8.setAttribute('aria-hidden', "true")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "bar-chart-value")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      n7.append(n8)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "bar-chart-label")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n7.append(n11)
      const update = (next: any) => {
        bar = next
        attr(n7, 'aria-label', bar.aria)
        n7.style.setProperty('--pct', text(bar.pct))
        n7.style.setProperty('--i', text(bar.index))
        n10.data = text(bar.value)
        n12.data = text(bar.label)
      }
      update(bar)
      return { node: n7, update }
    })
    n5.append(n6)
    n0.append(n5)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.ticks)
      n6list(state.bars)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'bar-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBarChart(tag = 'us-bar-chart') {
  if (!customElements.get(tag)) customElements.define(tag, BarChartElement)
}
