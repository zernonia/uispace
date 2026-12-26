// Generated from registry/column-chart/column-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Columns for several series, grouped or stacked: they grow in turn, spring to new values, re-flow when a series is hidden, and show every value for the group under the pointer.
// <us-column-chart>: set `series`, `data`, `stacked`, `format` as properties, listen for  (the event's detail).
import { createColumnChart, type ChartSeries, type ChartRow } from '@uispace/core/column-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ColumnChartElement extends HTMLElement {

  #controller = createColumnChart({
    series: [] as ChartSeries[],
    data: [] as ChartRow[],
    stacked: undefined,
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
    n0.setAttribute('data-slot', "column-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "column-chart-legend")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Series")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "column-chart-legend-item")
      n3.addEventListener('click', () => controller.toggle(l.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "column-chart-swatch")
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
    n6.setAttribute('data-slot', "column-chart-plot")
    n6.setAttribute('tabindex', "0")
    n6.setAttribute('role', "application")
    n6.setAttribute('aria-roledescription', "chart")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (tick: any) => tick.id, (tick: any) => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "column-chart-tick")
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
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "column-chart-groups")
    n10.setAttribute('aria-hidden', "true")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (g: any) => g.id, (g: any) => {
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "column-chart-group")
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "column-chart-bars")
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (b: any) => b.id, (b: any) => {
        const n15 = document.createElement('span')
        n15.setAttribute('data-slot', "column-chart-bar")
        const update = (next: any) => {
          b = next
          attr(n15, 'data-off', b.on ? undefined : '')
          n15.style.setProperty('--c', text(b.color))
          n15.style.setProperty('--h', text(b.h))
          n15.style.setProperty('--b', text(b.b))
          n15.style.setProperty('--j', text(b.index))
        }
        update(b)
        return { node: n15, update }
      })
      n13.append(n14)
      n12.append(n13)
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "column-chart-label")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n12.append(n16)
      const update = (next: any) => {
        g = next
        attr(n12, 'data-active', g.active ? '' : undefined)
        attr(n12, 'data-dim', g.dim ? '' : undefined)
        n12.style.setProperty('--i', text(g.index))
        n14list(g.bars)
        n17.data = text(g.label)
      }
      update(g)
      return { node: n12, update }
    })
    n10.append(n11)
    n6.append(n10)
    const n18 = document.createComment('if')
    const n18show = toggle(n18, () => {
      const n19 = document.createElement('div')
      n19.setAttribute('data-slot', "column-chart-tip")
      n19.setAttribute('aria-hidden', "true")
      const n20 = document.createElement('small')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n19.append(n20)
      const n22 = document.createComment('each')
      const n22list = keyed(n22, (r: any) => r.id, (r: any) => {
        const n23 = document.createElement('p')
        n23.setAttribute('data-slot', "column-chart-tip-row")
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
      return { nodes: [n19], update: () => {
        attr(n19, 'data-side', state.tip?.side ?? 'right')
        n19.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n21.data = text(state.tip?.label ?? '')
        n22list((state.tip?.rows ?? []))
      } }
    }, undefined)
    n6.append(n18)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-stacked', state.stacked ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.legend)
      attr(n6, 'aria-label', state.summary)
      n7list(state.ticks)
      n11list(state.groups)
      n18show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'column-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineColumnChart(tag = 'us-column-chart') {
  if (!customElements.get(tag)) customElements.define(tag, ColumnChartElement)
}
