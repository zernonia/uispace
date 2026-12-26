// Generated from registry/scatter-chart/scatter-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.
// <us-scatter-chart>: set `series`, `points`, `xLabel`, `yLabel`, `format` as properties, listen for  (the event's detail).
import { createScatterChart, type ChartSeries, type ScatterPoint } from '@uispace/core/scatter-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ScatterChartElement extends HTMLElement {

  #controller = createScatterChart({
    series: [] as ChartSeries[],
    points: [] as ScatterPoint[],
    xLabel: undefined,
    yLabel: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #series: ChartSeries[] = [] as ChartSeries[]
  get series(): ChartSeries[] { return this.#series }
  set series(value: ChartSeries[]) {
    this.#series = value
    this.#controller.setSeries(value)
  }

  #points: ScatterPoint[] = [] as ScatterPoint[]
  get points(): ScatterPoint[] { return this.#points }
  set points(value: ScatterPoint[]) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #xLabel?: string
  get xLabel(): string | undefined { return this.#xLabel }
  set xLabel(value: string | undefined) {
    this.#xLabel = value
    this.#controller.setXLabel(value)
  }

  #yLabel?: string
  get yLabel(): string | undefined { return this.#yLabel }
  set yLabel(value: string | undefined) {
    this.#yLabel = value
    this.#controller.setYLabel(value)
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
    n0.setAttribute('data-slot', "scatter-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "scatter-chart-legend")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Series")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "scatter-chart-legend-item")
      n3.addEventListener('click', () => controller.toggle(l.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "scatter-chart-swatch")
      n4.setAttribute('aria-hidden', "true")
      n3.append(n4)
      const n5 = document.createTextNode('')
      n3.append(n5)
      const update = (next: any) => {
        l = next
        attr(n3, 'aria-pressed', l.on ? 'true' : 'false')
        n3.style.setProperty('--c', text(l.color))
        n5.data = text(l.label)
      }
      update(l)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "scatter-chart-frame")
    const n7 = document.createComment('if')
    const n7show = toggle(n7, () => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "scatter-chart-y-label")
      n8.setAttribute('aria-hidden', "true")
      const n9 = document.createTextNode('')
      n8.append(n9)
      return { nodes: [n8], update: () => {
        n9.data = text(state.yLabel)
      } }
    }, undefined)
    n6.append(n7)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "scatter-chart-plot")
    n10.setAttribute('tabindex', "0")
    n10.setAttribute('role', "application")
    n10.setAttribute('aria-roledescription', "chart")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (t: any) => t.id, (t: any) => {
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "scatter-chart-y-tick")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createTextNode('')
      n12.append(n13)
      const update = (next: any) => {
        t = next
        n12.style.setProperty('--at', text(t.at + '%'))
        n13.data = text(t.label)
      }
      update(t)
      return { node: n12, update }
    })
    n10.append(n11)
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (t: any) => t.id, (t: any) => {
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "scatter-chart-x-tick")
      n15.setAttribute('aria-hidden', "true")
      const n16 = document.createTextNode('')
      n15.append(n16)
      const update = (next: any) => {
        t = next
        n15.style.setProperty('--at', text(t.at + '%'))
        n16.data = text(t.label)
      }
      update(t)
      return { node: n15, update }
    })
    n10.append(n14)
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (d: any) => d.id, (d: any) => {
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "scatter-chart-dot")
      n18.setAttribute('aria-hidden', "true")
      const update = (next: any) => {
        d = next
        attr(n18, 'data-on', d.on ? '' : undefined)
        attr(n18, 'data-active', d.active ? '' : undefined)
        n18.style.setProperty('--x', text(d.x))
        n18.style.setProperty('--y', text(d.y))
        n18.style.setProperty('--s', text(d.s))
        n18.style.setProperty('--c', text(d.color))
        n18.style.setProperty('--i', text(d.index))
      }
      update(d)
      return { node: n18, update }
    })
    n10.append(n17)
    const n19 = document.createComment('if')
    const n19show = toggle(n19, () => {
      const n20 = document.createElement('div')
      n20.setAttribute('data-slot', "scatter-chart-tip")
      n20.setAttribute('aria-hidden', "true")
      const n21 = document.createElement('b')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n20.append(n21)
      const n23 = document.createElement('span')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n20.append(n23)
      const n25 = document.createElement('span')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n20.append(n25)
      return { nodes: [n20], update: () => {
        attr(n20, 'data-side', state.tip?.side ?? 'right')
        n20.style.setProperty('--x', text(state.tip?.x ?? '0%'))
        n20.style.setProperty('--y', text(state.tip?.y ?? '0%'))
        n22.data = text(state.tip?.label ?? '')
        n24.data = text(state.tip?.xText ?? '')
        n26.data = text(state.tip?.yText ?? '')
      } }
    }, undefined)
    n10.append(n19)
    n6.append(n10)
    n0.append(n6)
    const n27 = document.createComment('if')
    const n27show = toggle(n27, () => {
      const n28 = document.createElement('p')
      n28.setAttribute('data-slot', "scatter-chart-x-label")
      n28.setAttribute('aria-hidden', "true")
      const n29 = document.createTextNode('')
      n28.append(n29)
      return { nodes: [n28], update: () => {
        n29.data = text(state.xLabel)
      } }
    }, undefined)
    n0.append(n27)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.legend)
      n7show(Boolean(state.yLabel))
      attr(n10, 'aria-label', state.summary)
      n11list(state.yTicks)
      n14list(state.xTicks)
      n17list(state.dots)
      n19show(Boolean(state.tip))
      n27show(Boolean(state.xLabel))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'scatter-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineScatterChart(tag = 'us-scatter-chart') {
  if (!customElements.get(tag)) customElements.define(tag, ScatterChartElement)
}
