// Generated from registry/radar-chart/radar-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.
// <us-radar-chart>: set `series`, `data`, `max`, `format` as properties, listen for  (the event's detail).
import { createRadarChart, type ChartSeries, type ChartRow } from '@uispace/core/radar-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class RadarChartElement extends HTMLElement {

  #controller = createRadarChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    max: undefined,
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

  #max?: number
  get max(): number | undefined { return this.#max }
  set max(value: number | undefined) {
    this.#max = value
    this.#controller.setMax(value)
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
    n0.setAttribute('data-slot', "radar-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "radar-chart-legend")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Series")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "radar-chart-legend-item")
      n3.addEventListener('click', () => controller.toggle(l.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "radar-chart-swatch")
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
    n6.setAttribute('data-slot', "radar-chart-plot")
    n6.setAttribute('tabindex', "0")
    n6.setAttribute('role', "application")
    n6.setAttribute('aria-roledescription', "chart")
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n7.setAttribute('data-slot', "radar-chart-svg")
    n7.setAttribute('viewBox', "0 0 200 200")
    n7.setAttribute('aria-hidden', "true")
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (r: any) => r.id, (r: any) => {
      const n9 = document.createElementNS('http://www.w3.org/2000/svg', 'polygon')
      n9.setAttribute('data-slot', "radar-chart-ring")
      const update = (next: any) => {
        r = next
        attr(n9, 'points', r.points)
      }
      update(r)
      return { node: n9, update }
    })
    n7.append(n8)
    const n10 = document.createComment('each')
    const n10list = keyed(n10, (s: any) => s.id, (s: any) => {
      const n11 = document.createElementNS('http://www.w3.org/2000/svg', 'line')
      n11.setAttribute('data-slot', "radar-chart-spoke")
      n11.setAttribute('x1', "100")
      n11.setAttribute('y1', "100")
      const update = (next: any) => {
        s = next
        attr(n11, 'x2', s.x2)
        attr(n11, 'y2', s.y2)
      }
      update(s)
      return { node: n11, update }
    })
    n7.append(n10)
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (sh: any) => sh.id, (sh: any) => {
      const n13 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n13.setAttribute('data-slot', "radar-chart-shape")
      const n14 = document.createElementNS('http://www.w3.org/2000/svg', 'polygon')
      n13.append(n14)
      const n15 = document.createComment('each')
      const n15list = keyed(n15, (d: any) => d.id, (d: any) => {
        const n16 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        n16.setAttribute('data-slot', "radar-chart-dot")
        n16.setAttribute('r', "3")
        const update = (next: any) => {
          d = next
          attr(n16, 'cx', d.cx)
          attr(n16, 'cy', d.cy)
          attr(n16, 'data-active', d.active ? '' : undefined)
        }
        update(d)
        return { node: n16, update }
      })
      n13.append(n15)
      const update = (next: any) => {
        sh = next
        attr(n13, 'data-off', sh.on ? undefined : '')
        n13.style.setProperty('--c', text(sh.color))
        attr(n14, 'points', sh.points)
        n15list(sh.dots)
      }
      update(sh)
      return { node: n13, update }
    })
    n7.append(n12)
    n6.append(n7)
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (a: any) => a.id, (a: any) => {
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "radar-chart-axis")
      n18.setAttribute('aria-hidden', "true")
      const n19 = document.createTextNode('')
      n18.append(n19)
      const update = (next: any) => {
        a = next
        attr(n18, 'data-align', a.align)
        attr(n18, 'data-active', a.active ? '' : undefined)
        n18.style.setProperty('--x', text(a.x))
        n18.style.setProperty('--y', text(a.y))
        n19.data = text(a.label)
      }
      update(a)
      return { node: n18, update }
    })
    n6.append(n17)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('div')
      n21.setAttribute('data-slot', "radar-chart-tip")
      n21.setAttribute('aria-hidden', "true")
      const n22 = document.createElement('small')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createComment('each')
      const n24list = keyed(n24, (r: any) => r.id, (r: any) => {
        const n25 = document.createElement('p')
        n25.setAttribute('data-slot', "radar-chart-tip-row")
        const n26 = document.createElement('i')
        n26.setAttribute('aria-hidden', "true")
        n25.append(n26)
        const n27 = document.createElement('span')
        const n28 = document.createTextNode('')
        n27.append(n28)
        n25.append(n27)
        const n29 = document.createElement('b')
        const n30 = document.createTextNode('')
        n29.append(n30)
        n25.append(n29)
        const update = (next: any) => {
          r = next
          n25.style.setProperty('--c', text(r.color))
          n28.data = text(r.label)
          n30.data = text(r.value)
        }
        update(r)
        return { node: n25, update }
      })
      n21.append(n24)
      return { nodes: [n21], update: () => {
        n23.data = text(state.tip?.label ?? '')
        n24list((state.tip?.rows ?? []))
      } }
    }, undefined)
    n6.append(n20)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.legend)
      attr(n6, 'aria-label', state.summary)
      n8list(state.rings)
      n10list(state.spokes)
      n12list(state.shapes)
      n17list(state.axes)
      n20show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'radar-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRadarChart(tag = 'us-radar-chart') {
  if (!customElements.get(tag)) customElements.define(tag, RadarChartElement)
}
