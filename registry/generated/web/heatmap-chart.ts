// Generated from registry/heatmap-chart/heatmap-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.
// <us-heatmap-chart>: set `data`, `unit`, `levels`, `format` as properties, listen for  (the event's detail).
import { createHeatmapChart, type HeatDatum } from '@uispace/core/heatmap-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class HeatmapChartElement extends HTMLElement {

  #controller = createHeatmapChart({
    data: [] as HeatDatum[],
    unit: undefined,
    levels: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: HeatDatum[] = [] as HeatDatum[]
  get data(): HeatDatum[] { return this.#data }
  set data(value: HeatDatum[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #unit?: string
  get unit(): string | undefined { return this.#unit }
  set unit(value: string | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  #levels?: number
  get levels(): number | undefined { return this.#levels }
  set levels(value: number | undefined) {
    this.#levels = value
    this.#controller.setLevels(value)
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
    n0.setAttribute('data-slot', "heatmap-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "heatmap-chart-scroll")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "heatmap-chart-months")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (m: any) => m.id, (m: any) => {
      const n4 = document.createElement('span')
      const n5 = document.createTextNode('')
      n4.append(n5)
      const update = (next: any) => {
        m = next
        n4.style.setProperty('--col', text(m.col))
        n5.data = text(m.label)
      }
      update(m)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "heatmap-chart-body")
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "heatmap-chart-days")
    n7.setAttribute('aria-hidden', "true")
    const n8 = document.createElement('span')
    const n9 = document.createTextNode("")
    n8.append(n9)
    n7.append(n8)
    const n10 = document.createElement('span')
    const n11 = document.createTextNode("Mon")
    n10.append(n11)
    n7.append(n10)
    const n12 = document.createElement('span')
    const n13 = document.createTextNode("")
    n12.append(n13)
    n7.append(n12)
    const n14 = document.createElement('span')
    const n15 = document.createTextNode("Wed")
    n14.append(n15)
    n7.append(n14)
    const n16 = document.createElement('span')
    const n17 = document.createTextNode("")
    n16.append(n17)
    n7.append(n16)
    const n18 = document.createElement('span')
    const n19 = document.createTextNode("Fri")
    n18.append(n19)
    n7.append(n18)
    const n20 = document.createElement('span')
    const n21 = document.createTextNode("")
    n20.append(n21)
    n7.append(n20)
    n6.append(n7)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "heatmap-chart-plot")
    n22.setAttribute('tabindex', "0")
    n22.setAttribute('role', "application")
    n22.setAttribute('aria-roledescription', "chart")
    const n23 = document.createComment('each')
    const n23list = keyed(n23, (c: any) => c.id, (c: any) => {
      const n24 = document.createElement('span')
      n24.setAttribute('data-slot', "heatmap-chart-cell")
      n24.setAttribute('aria-hidden', "true")
      const update = (next: any) => {
        c = next
        attr(n24, 'data-level', c.level)
        attr(n24, 'data-active', c.active ? '' : undefined)
        n24.style.setProperty('--col', text(c.col))
        n24.style.setProperty('--row', text(c.row))
        n24.style.setProperty('--p', text(c.p))
        n24.style.setProperty('--delay', text(c.delay))
      }
      update(c)
      return { node: n24, update }
    })
    n22.append(n23)
    const n25 = document.createComment('if')
    const n25show = toggle(n25, () => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "heatmap-chart-tip")
      n26.setAttribute('aria-hidden', "true")
      const n27 = document.createElement('b')
      const n28 = document.createTextNode('')
      n27.append(n28)
      n26.append(n27)
      const n29 = document.createElement('small')
      const n30 = document.createTextNode('')
      n29.append(n30)
      n26.append(n29)
      return { nodes: [n26], update: () => {
        attr(n26, 'data-side', state.tip?.side ?? 'right')
        n26.style.setProperty('--col', text(state.tip?.col ?? 1))
        n26.style.setProperty('--row', text(state.tip?.row ?? 1))
        n28.data = text(state.tip?.text ?? '')
        n30.data = text(state.tip?.date ?? '')
      } }
    }, undefined)
    n22.append(n25)
    n6.append(n22)
    n1.append(n6)
    n0.append(n1)
    const n31 = document.createElement('figcaption')
    n31.setAttribute('data-slot', "heatmap-chart-footer")
    const n32 = document.createElement('span')
    const n33 = document.createTextNode('')
    n32.append(n33)
    n31.append(n32)
    const n34 = document.createElement('span')
    n34.setAttribute('data-slot', "heatmap-chart-key")
    n34.setAttribute('aria-hidden', "true")
    const n35 = document.createTextNode("Less")
    n34.append(n35)
    const n36 = document.createComment('each')
    const n36list = keyed(n36, (k: any) => k.id, (k: any) => {
      const n37 = document.createElement('i')
      const update = (next: any) => {
        k = next
        n37.style.setProperty('--p', text(k.p))
      }
      update(k)
      return { node: n37, update }
    })
    n34.append(n36)
    const n38 = document.createTextNode("More")
    n34.append(n38)
    n31.append(n34)
    n0.append(n31)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-shown', state.shown ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--weeks', text(state.weeks))
      n3list(state.months)
      attr(n22, 'aria-label', state.summary)
      n23list(state.cells)
      n25show(Boolean(state.tip))
      n33.data = text(state.total)
      n36list(state.scale)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'heatmap-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHeatmapChart(tag = 'us-heatmap-chart') {
  if (!customElements.get(tag)) customElements.define(tag, HeatmapChartElement)
}
