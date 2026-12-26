// Generated from registry/range-area-chart/range-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.
// <us-range-area-chart>: set `data`, `label`, `curve`, `format` as properties, listen for  (the event's detail).
import { createRangeAreaChart, type RangePoint } from '@uispace/core/range-area-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class RangeAreaChartElement extends HTMLElement {

  #controller = createRangeAreaChart({
    data: [] as RangePoint[],
    label: undefined,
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

  #data: RangePoint[] = [] as RangePoint[]
  get data(): RangePoint[] { return this.#data }
  set data(value: RangePoint[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "range-area-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "range-area-chart-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "chart")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (tick: any) => tick.id, (tick: any) => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "range-area-chart-tick")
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
    n5.setAttribute('data-slot', "range-area-chart-svg")
    n5.setAttribute('viewBox', "0 0 100 100")
    n5.setAttribute('preserveAspectRatio', "none")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n6.setAttribute('data-slot', "range-area-chart-band")
    n5.append(n6)
    const n7 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n7.setAttribute('data-slot', "range-area-chart-edge")
    n5.append(n7)
    const n8 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    n8.setAttribute('data-slot', "range-area-chart-edge")
    n5.append(n8)
    const n9 = document.createComment('if')
    const n9show = toggle(n9, () => {
      const n10 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n10.setAttribute('data-slot', "range-area-chart-line")
      return { nodes: [n10], update: () => {
        attr(n10, 'd', state.line)
      } }
    }, undefined)
    n5.append(n9)
    n1.append(n5)
    const n11 = document.createComment('if')
    const n11show = toggle(n11, () => {
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "range-area-chart-cursor")
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "range-area-chart-span")
      n12.append(n13)
      const n14 = document.createComment('if')
      const n14show = toggle(n14, () => {
        const n15 = document.createElement('span')
        n15.setAttribute('data-slot', "range-area-chart-dot")
        return { nodes: [n15], update: () => {
          n15.style.setProperty('--y', text(state.tip?.mid ?? '0%'))
        } }
      }, undefined)
      n12.append(n14)
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "range-area-chart-tip")
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('b')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('span')
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          n23.data = text((state.tip?.name ?? '') + ' ' + (state.tip?.value ?? ''))
        } }
      }, undefined)
      n16.append(n21)
      n12.append(n16)
      return { nodes: [n12], update: () => {
        attr(n12, 'data-side', state.tip?.side ?? 'right')
        n12.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n13.style.setProperty('--hi', text(state.tip?.hi ?? '0%'))
        n13.style.setProperty('--lo', text(state.tip?.lo ?? '0%'))
        n14show(Boolean(state.tip?.mid))
        n18.data = text(state.tip?.label ?? '')
        n20.data = text(state.tip?.range ?? '')
        n21show(Boolean(state.tip?.value))
      } }
    }, undefined)
    n1.append(n11)
    n0.append(n1)
    const n24 = document.createElement('div')
    n24.setAttribute('data-slot', "range-area-chart-labels")
    n24.setAttribute('aria-hidden', "true")
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (l: any) => l.id, (l: any) => {
      const n26 = document.createElement('span')
      n26.setAttribute('data-slot', "range-area-chart-label")
      const n27 = document.createTextNode('')
      n26.append(n27)
      const update = (next: any) => {
        l = next
        attr(n26, 'data-edge', l.edge)
        attr(n26, 'data-minor', l.minor ? '' : undefined)
        n26.style.setProperty('--x', text(l.x + '%'))
        n27.data = text(l.label)
      }
      update(l)
      return { node: n26, update }
    })
    n24.append(n25)
    n0.append(n24)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n2list(state.ticks)
      attr(n6, 'd', state.band)
      attr(n7, 'd', state.upper)
      attr(n8, 'd', state.lower)
      n9show(Boolean(state.line))
      n11show(Boolean(state.tip))
      n25list(state.labels)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'range-area-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineRangeAreaChart(tag = 'us-range-area-chart') {
  if (!customElements.get(tag)) customElements.define(tag, RangeAreaChartElement)
}
