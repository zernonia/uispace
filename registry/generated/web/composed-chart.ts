// Generated from registry/composed-chart/composed-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.
// <us-composed-chart>: set `series`, `data`, `curve`, `format` as properties, listen for  (the event's detail).
import { createComposedChart, type ComposedSeries, type ChartRow } from '@uispace/core/composed-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ComposedChartElement extends HTMLElement {

  #controller = createComposedChart({
    series: [] as ComposedSeries[],
    data: [] as ChartRow[],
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

  #series: ComposedSeries[] = [] as ComposedSeries[]
  get series(): ComposedSeries[] { return this.#series }
  set series(value: ComposedSeries[]) {
    this.#series = value
    this.#controller.setSeries(value)
  }

  #data: ChartRow[] = [] as ChartRow[]
  get data(): ChartRow[] { return this.#data }
  set data(value: ChartRow[]) {
    this.#data = value
    this.#controller.setData(value)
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
    n0.setAttribute('data-slot', "composed-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "composed-chart-legend")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Series")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "composed-chart-legend-item")
      n3.addEventListener('click', () => controller.toggle(l.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "composed-chart-swatch")
      n4.setAttribute('aria-hidden', "true")
      n3.append(n4)
      const n5 = document.createTextNode('')
      n3.append(n5)
      const update = (next: any) => {
        l = next
        attr(n3, 'data-kind', l.kind)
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
    n6.setAttribute('data-slot', "composed-chart-plot")
    n6.setAttribute('tabindex', "0")
    n6.setAttribute('role', "application")
    n6.setAttribute('aria-roledescription', "chart")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (tick: any) => tick.id, (tick: any) => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "composed-chart-tick")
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
    n10.setAttribute('data-slot', "composed-chart-groups")
    n10.setAttribute('aria-hidden', "true")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (g: any) => g.id, (g: any) => {
      const n12 = document.createElement('div')
      n12.setAttribute('data-slot', "composed-chart-group")
      const n13 = document.createElement('div')
      n13.setAttribute('data-slot', "composed-chart-bars")
      const n14 = document.createComment('each')
      const n14list = keyed(n14, (b: any) => b.id, (b: any) => {
        const n15 = document.createElement('span')
        n15.setAttribute('data-slot', "composed-chart-bar")
        const update = (next: any) => {
          b = next
          attr(n15, 'data-off', b.on ? undefined : '')
          n15.style.setProperty('--c', text(b.color))
          n15.style.setProperty('--top', text(b.top))
          n15.style.setProperty('--h', text(b.h))
          n15.style.setProperty('--j', text(b.index))
        }
        update(b)
        return { node: n15, update }
      })
      n13.append(n14)
      n12.append(n13)
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "composed-chart-label")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n12.append(n16)
      const update = (next: any) => {
        g = next
        attr(n12, 'data-active', g.active ? '' : undefined)
        n14list(g.bars)
        attr(n16, 'data-edge', g.edge)
        n17.data = text(g.label)
      }
      update(g)
      return { node: n12, update }
    })
    n10.append(n11)
    n6.append(n10)
    const n18 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n18.setAttribute('data-slot', "composed-chart-svg")
    n18.setAttribute('viewBox', "0 0 100 100")
    n18.setAttribute('preserveAspectRatio', "none")
    n18.setAttribute('aria-hidden', "true")
    const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (p: any) => p.id, (p: any) => {
      const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient')
      n21.setAttribute('x1', "0")
      n21.setAttribute('y1', "0")
      n21.setAttribute('x2', "0")
      n21.setAttribute('y2', "1")
      const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
      n22.setAttribute('data-slot', "composed-chart-stop-top")
      n22.setAttribute('offset', "0")
      n21.append(n22)
      const n23 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
      n23.setAttribute('data-slot', "composed-chart-stop-bottom")
      n23.setAttribute('offset', "1")
      n21.append(n23)
      const update = (next: any) => {
        p = next
        attr(n21, 'id', p.grad)
        n21.style.setProperty('--c', text(p.color))
      }
      update(p)
      return { node: n21, update }
    })
    n19.append(n20)
    n18.append(n19)
    const n24 = document.createComment('each')
    const n24list = keyed(n24, (p: any) => p.id, (p: any) => {
      const n25 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n25.setAttribute('data-slot', "composed-chart-series")
      const n26 = document.createComment('if')
      const n26show = toggle(n26, () => {
        const n27 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n27.setAttribute('data-slot', "composed-chart-area")
        return { nodes: [n27], update: () => {
          attr(n27, 'd', p.area)
          attr(n27, 'fill', p.fill)
        } }
      }, undefined)
      n25.append(n26)
      const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n28.setAttribute('data-slot', "composed-chart-line")
      n25.append(n28)
      const update = (next: any) => {
        p = next
        attr(n25, 'data-off', p.on ? undefined : '')
        attr(n25, 'data-dashed', p.dashed ? '' : undefined)
        n25.style.setProperty('--c', text(p.color))
        n26show(Boolean(p.area))
        attr(n28, 'd', p.line)
      }
      update(p)
      return { node: n25, update }
    })
    n18.append(n24)
    n6.append(n18)
    const n29 = document.createElement('div')
    n29.setAttribute('data-slot', "composed-chart-dots")
    n29.setAttribute('aria-hidden', "true")
    const n30 = document.createComment('each')
    const n30list = keyed(n30, (p: any) => p.id, (p: any) => {
      const n31 = document.createElement('div')
      n31.setAttribute('data-slot', "composed-chart-dot-row")
      const n32 = document.createComment('each')
      const n32list = keyed(n32, (d: any) => d.id, (d: any) => {
        const n33 = document.createElement('span')
        n33.setAttribute('data-slot', "composed-chart-dot")
        const update = (next: any) => {
          d = next
          attr(n33, 'data-active', d.active ? '' : undefined)
          n33.style.setProperty('--x', text(d.x))
          n33.style.setProperty('--y', text(d.y))
        }
        update(d)
        return { node: n33, update }
      })
      n31.append(n32)
      const update = (next: any) => {
        p = next
        attr(n31, 'data-off', p.on ? undefined : '')
        n31.style.setProperty('--c', text(p.color))
        n32list(p.dots)
      }
      update(p)
      return { node: n31, update }
    })
    n29.append(n30)
    n6.append(n29)
    const n34 = document.createComment('if')
    const n34show = toggle(n34, () => {
      const n35 = document.createElement('div')
      n35.setAttribute('data-slot', "composed-chart-tip")
      n35.setAttribute('aria-hidden', "true")
      const n36 = document.createElement('small')
      const n37 = document.createTextNode('')
      n36.append(n37)
      n35.append(n36)
      const n38 = document.createComment('each')
      const n38list = keyed(n38, (r: any) => r.id, (r: any) => {
        const n39 = document.createElement('p')
        n39.setAttribute('data-slot', "composed-chart-tip-row")
        const n40 = document.createElement('i')
        n40.setAttribute('aria-hidden', "true")
        n39.append(n40)
        const n41 = document.createElement('span')
        const n42 = document.createTextNode('')
        n41.append(n42)
        n39.append(n41)
        const n43 = document.createElement('b')
        const n44 = document.createTextNode('')
        n43.append(n44)
        n39.append(n43)
        const update = (next: any) => {
          r = next
          n39.style.setProperty('--c', text(r.color))
          n42.data = text(r.label)
          n44.data = text(r.value)
        }
        update(r)
        return { node: n39, update }
      })
      n35.append(n38)
      return { nodes: [n35], update: () => {
        attr(n35, 'data-side', state.tip?.side ?? 'right')
        n35.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n37.data = text(state.tip?.label ?? '')
        n38list((state.tip?.rows ?? []))
      } }
    }, undefined)
    n6.append(n34)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.legend)
      attr(n6, 'aria-label', state.summary)
      n6.style.setProperty('--bars', text(state.barCount))
      n7list(state.ticks)
      n11list(state.groups)
      n20list(state.lines)
      n24list(state.lines)
      n30list(state.lines)
      n34show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'composed-chart', controller: controller, agent: {'actions':{'toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineComposedChart(tag = 'us-composed-chart') {
  if (!customElements.get(tag)) customElements.define(tag, ComposedChartElement)
}
