// Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.
// <us-area-chart>: set `series`, `data`, `stacked`, `curve`, `format` as properties, listen for  (the event's detail).
import { createAreaChart, type ChartSeries, type ChartRow } from '@uispace/core/area-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class AreaChartElement extends HTMLElement {

  #controller = createAreaChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    stacked: undefined,
    curve: undefined,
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

  #data: ChartRow[] = [] as ChartRow[]
  get data(): ChartRow[] { return this.#data }
  set data(value: ChartRow[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #stacked?: boolean
  get stacked(): boolean | undefined { return this.#stacked }
  set stacked(value: boolean | undefined) {
    this.#stacked = value
    this.#controller.setStacked(value)
  }

  #curve?: 'smooth' | 'linear'
  get curve(): 'smooth' | 'linear' | undefined { return this.#curve }
  set curve(value: 'smooth' | 'linear' | undefined) {
    this.#curve = value
    this.#controller.setCurve(value)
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
    n0.setAttribute('data-slot', "area-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "area-chart-legend")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Series")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "area-chart-legend-item")
      n3.addEventListener('click', () => controller.toggle(l.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "area-chart-swatch")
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
    n6.setAttribute('data-slot', "area-chart-plot")
    n6.setAttribute('tabindex', "0")
    n6.setAttribute('role', "application")
    n6.setAttribute('aria-roledescription', "chart")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (tick: any) => tick.id, (tick: any) => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "area-chart-tick")
      n8.setAttribute('aria-hidden', "true")
      const n9 = document.createTextNode('')
      n8.append(n9)
      const update = (next: any) => {
        tick = next
        n8.style.setProperty('--y', text(tick.y + '%'))
        n9.data = text(tick.label)
      }
      update(tick)
      return { node: n8, update }
    })
    n6.append(n7)
    const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n10.setAttribute('data-slot', "area-chart-svg")
    n10.setAttribute('viewBox', "0 0 100 100")
    n10.setAttribute('preserveAspectRatio', "none")
    n10.setAttribute('aria-hidden', "true")
    const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (p: any) => p.id, (p: any) => {
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient')
      n13.setAttribute('x1', "0")
      n13.setAttribute('y1', "0")
      n13.setAttribute('x2', "0")
      n13.setAttribute('y2', "1")
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
      n14.setAttribute('data-slot', "area-chart-stop-top")
      n14.setAttribute('offset', "0")
      n13.append(n14)
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
      n15.setAttribute('data-slot', "area-chart-stop-bottom")
      n15.setAttribute('offset', "1")
      n13.append(n15)
      const update = (next: any) => {
        p = next
        attr(n13, 'id', p.grad)
        n13.style.setProperty('--c', text(p.color))
      }
      update(p)
      return { node: n13, update }
    })
    n11.append(n12)
    n10.append(n11)
    const n16 = document.createComment('each')
    const n16list = keyed(n16, (p: any) => p.id, (p: any) => {
      const n17 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n17.setAttribute('data-slot', "area-chart-series")
      const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n18.setAttribute('data-slot', "area-chart-area")
      n17.append(n18)
      const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n19.setAttribute('data-slot', "area-chart-line")
      n17.append(n19)
      const update = (next: any) => {
        p = next
        attr(n17, 'data-off', p.on ? undefined : '')
        n17.style.setProperty('--c', text(p.color))
        attr(n18, 'd', p.area)
        attr(n18, 'fill', p.fill)
        attr(n19, 'd', p.line)
      }
      update(p)
      return { node: n17, update }
    })
    n10.append(n16)
    n6.append(n10)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "area-chart-cursor")
      n21.setAttribute('aria-hidden', "true")
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (r: any) => r.id, (r: any) => {
        const n23 = document.createElement('span')
        n23.setAttribute('data-slot', "area-chart-dot")
        const update = (next: any) => {
          r = next
          n23.style.setProperty('--y', text(r.y + '%'))
          n23.style.setProperty('--c', text(r.color))
        }
        update(r)
        return { node: n23, update }
      })
      n21.append(n22)
      const n24 = document.createElement('div')
      n24.setAttribute('data-slot', "area-chart-tip")
      const n25 = document.createElement('small')
      const n26 = document.createTextNode('')
      n25.append(n26)
      n24.append(n25)
      const n27 = document.createComment('each')
      const n27list = keyed(n27, (r: any) => r.id, (r: any) => {
        const n28 = document.createElement('p')
        n28.setAttribute('data-slot', "area-chart-tip-row")
        const n29 = document.createElement('i')
        n29.setAttribute('aria-hidden', "true")
        n28.append(n29)
        const n30 = document.createElement('span')
        const n31 = document.createTextNode('')
        n30.append(n31)
        n28.append(n30)
        const n32 = document.createElement('b')
        const n33 = document.createTextNode('')
        n32.append(n33)
        n28.append(n32)
        const update = (next: any) => {
          r = next
          n28.style.setProperty('--c', text(r.color))
          n31.data = text(r.label)
          n33.data = text(r.value)
        }
        update(r)
        return { node: n28, update }
      })
      n24.append(n27)
      n21.append(n24)
      return { nodes: [n21], update: () => {
        attr(n21, 'data-side', state.tip?.side ?? 'right')
        n21.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n22list((state.tip?.rows ?? []))
        n26.data = text(state.tip?.label ?? '')
        n27list((state.tip?.rows ?? []))
      } }
    }, undefined)
    n6.append(n20)
    n0.append(n6)
    const n34 = document.createElement('div')
    n34.setAttribute('data-slot', "area-chart-labels")
    n34.setAttribute('aria-hidden', "true")
    const n35 = document.createComment('each')
    const n35list = keyed(n35, (l: any) => l.id, (l: any) => {
      const n36 = document.createElement('span')
      n36.setAttribute('data-slot', "area-chart-label")
      const n37 = document.createTextNode('')
      n36.append(n37)
      const update = (next: any) => {
        l = next
        attr(n36, 'data-edge', l.edge)
        attr(n36, 'data-minor', l.minor ? '' : undefined)
        n36.style.setProperty('--x', text(l.x + '%'))
        n37.data = text(l.label)
      }
      update(l)
      return { node: n36, update }
    })
    n34.append(n35)
    n0.append(n34)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.legend)
      attr(n6, 'aria-label', state.summary)
      n7list(state.ticks)
      n12list(state.paths)
      n16list(state.paths)
      n20show(Boolean(state.tip))
      n35list(state.labels)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'area-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineAreaChart(tag = 'us-area-chart') {
  if (!customElements.get(tag)) customElements.define(tag, AreaChartElement)
}
