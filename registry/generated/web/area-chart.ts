// Generated from registry/area-chart/area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.
// <uv-area-chart>: set `series`, `data`, `stacked`, `curve`, `format` as properties, listen for  (the event's detail).
import { createAreaChart, type ChartSeries, type ChartRow } from '@uiverse/core/area-chart'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class AreaChartElement extends HTMLElement {

  #given?: Node[]
  #controller = createAreaChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    stacked: undefined,
    curve: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "area-chart")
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
    n6.setAttribute('role', "img")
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
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (p: any) => p.id, (p: any) => {
      const n12 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n12.setAttribute('data-slot', "area-chart-series")
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n13.setAttribute('data-slot', "area-chart-area")
      n12.append(n13)
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n14.setAttribute('data-slot', "area-chart-line")
      n12.append(n14)
      const update = (next: any) => {
        p = next
        attr(n12, 'data-off', p.on ? undefined : '')
        n12.style.setProperty('--c', text(p.color))
        attr(n13, 'd', p.area)
        attr(n14, 'd', p.line)
      }
      update(p)
      return { node: n12, update }
    })
    n10.append(n11)
    n6.append(n10)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "area-chart-cursor")
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createComment('each')
      const n17list = keyed(n17, (r: any) => r.id, (r: any) => {
        const n18 = document.createElement('span')
        n18.setAttribute('data-slot', "area-chart-dot")
        const update = (next: any) => {
          r = next
          n18.style.setProperty('--y', text(r.y + '%'))
          n18.style.setProperty('--c', text(r.color))
        }
        update(r)
        return { node: n18, update }
      })
      n16.append(n17)
      const n19 = document.createElement('div')
      n19.setAttribute('data-slot', "area-chart-tip")
      const n20 = document.createElement('small')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n19.append(n20)
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (r: any) => r.id, (r: any) => {
        const n23 = document.createElement('p')
        n23.setAttribute('data-slot', "area-chart-tip-row")
        const n24 = document.createElement('i')
        n24.setAttribute('aria-hidden', "true")
        n23.append(n24)
        const n25 = document.createElement('span')
        const n26 = document.createTextNode('')
        n25.append(n26)
        n23.append(n25)
        const n27 = document.createElement('b')
        const n28 = document.createTextNode('')
        n27.append(n28)
        n23.append(n27)
        const update = (next: any) => {
          r = next
          n23.style.setProperty('--c', text(r.color))
          n26.data = text(r.label)
          n28.data = text(r.value)
        }
        update(r)
        return { node: n23, update }
      })
      n19.append(n22)
      n16.append(n19)
      return { nodes: [n16], update: () => {
        attr(n16, 'data-side', state.tip?.side ?? 'right')
        n16.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n17list((state.tip?.rows ?? []))
        n21.data = text(state.tip?.label ?? '')
        n22list((state.tip?.rows ?? []))
      } }
    }, undefined)
    n6.append(n15)
    n0.append(n6)
    const n29 = document.createElement('div')
    n29.setAttribute('data-slot', "area-chart-labels")
    n29.setAttribute('aria-hidden', "true")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (l: any) => l.id, (l: any) => {
      const n31 = document.createElement('span')
      n31.setAttribute('data-slot', "area-chart-label")
      const n32 = document.createTextNode('')
      n31.append(n32)
      const update = (next: any) => {
        l = next
        attr(n31, 'data-edge', l.edge)
        attr(n31, 'data-minor', l.minor ? '' : undefined)
        n31.style.setProperty('--x', text(l.x + '%'))
        n32.data = text(l.label)
      }
      update(l)
      return { node: n31, update }
    })
    n29.append(n30)
    n0.append(n29)
    const update = () => {
      state = controller.getState()
      n2list(state.legend)
      attr(n6, 'aria-label', state.summary)
      n7list(state.ticks)
      n11list(state.paths)
      n15show(Boolean(state.tip))
      n30list(state.labels)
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

export function defineAreaChart(tag = 'uv-area-chart') {
  if (!customElements.get(tag)) customElements.define(tag, AreaChartElement)
}
