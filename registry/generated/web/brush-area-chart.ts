// Generated from registry/brush-area-chart/brush-area-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.
// <us-brush-area-chart>: set `series`, `data`, `range`, `format` as properties, listen for "rangechange" (the event's detail).
import { createBrushAreaChart, type BrushSeries, type ChartRow } from '@uispace/core/brush-area-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BrushAreaChartElement extends HTMLElement {

  #controller = createBrushAreaChart({
    series: [] as BrushSeries[],
    data: [] as ChartRow[],
    range: undefined,
    format: undefined,
    onRangeChange: (detail) => this.dispatchEvent(new CustomEvent('rangechange', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #series: BrushSeries[] = [] as BrushSeries[]
  get series(): BrushSeries[] { return this.#series }
  set series(value: BrushSeries[]) {
    this.#series = value
    this.#controller.setSeries(value)
  }

  #data: ChartRow[] = [] as ChartRow[]
  get data(): ChartRow[] { return this.#data }
  set data(value: ChartRow[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #range?: [number, number]
  get range(): [number, number] | undefined { return this.#range }
  set range(value: [number, number] | undefined) {
    this.#range = value
    this.#controller.setRange(value)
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
    n0.setAttribute('data-slot', "brush-area-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "brush-area-chart-legend")
    n1.setAttribute('role', "group")
    n1.setAttribute('aria-label', "Series")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElement('button')
      n3.setAttribute('type', "button")
      n3.setAttribute('data-slot', "brush-area-chart-legend-item")
      n3.addEventListener('click', () => controller.toggle(l.id))
      const n4 = document.createElement('span')
      n4.setAttribute('data-slot', "brush-area-chart-swatch")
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
    n6.setAttribute('data-slot', "brush-area-chart-plot")
    n6.setAttribute('tabindex', "0")
    n6.setAttribute('role', "application")
    n6.setAttribute('aria-roledescription', "chart")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (tick: any) => tick.id, (tick: any) => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "brush-area-chart-tick")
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
    n10.setAttribute('data-slot', "brush-area-chart-svg")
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
      n14.setAttribute('data-slot', "brush-area-chart-stop-top")
      n14.setAttribute('offset', "0")
      n13.append(n14)
      const n15 = document.createElementNS('http://www.w3.org/2000/svg', 'stop')
      n15.setAttribute('data-slot', "brush-area-chart-stop-bottom")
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
      n17.setAttribute('data-slot', "brush-area-chart-series")
      const n18 = document.createComment('if')
      const n18show = toggle(n18, () => {
        const n19 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n19.setAttribute('data-slot', "brush-area-chart-band")
        return { nodes: [n19], update: () => {
          attr(n19, 'd', p.band)
        } }
      }, undefined)
      n17.append(n18)
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        n21.setAttribute('data-slot', "brush-area-chart-area")
        return { nodes: [n21], update: () => {
          attr(n21, 'd', p.area)
          attr(n21, 'fill', p.fill)
        } }
      }, undefined)
      n17.append(n20)
      const n22 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n22.setAttribute('data-slot', "brush-area-chart-line")
      n17.append(n22)
      const update = (next: any) => {
        p = next
        attr(n17, 'data-off', p.on ? undefined : '')
        attr(n17, 'data-dashed', p.dashed ? '' : undefined)
        n17.style.setProperty('--c', text(p.color))
        n18show(Boolean(p.band))
        n20show(Boolean(p.area))
        attr(n22, 'd', p.line)
      }
      update(p)
      return { node: n17, update }
    })
    n10.append(n16)
    n6.append(n10)
    const n23 = document.createComment('if')
    const n23show = toggle(n23, () => {
      const n24 = document.createElement('div')
      n24.setAttribute('data-slot', "brush-area-chart-cursor")
      n24.setAttribute('aria-hidden', "true")
      const n25 = document.createComment('each')
      const n25list = keyed(n25, (r: any) => r.id, (r: any) => {
        const n26 = document.createElement('span')
        n26.setAttribute('data-slot', "brush-area-chart-dot")
        const update = (next: any) => {
          r = next
          n26.style.setProperty('--y', text(r.y))
          n26.style.setProperty('--c', text(r.color))
        }
        update(r)
        return { node: n26, update }
      })
      n24.append(n25)
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "brush-area-chart-tip")
      const n28 = document.createElement('small')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n27.append(n28)
      const n30 = document.createComment('each')
      const n30list = keyed(n30, (r: any) => r.id, (r: any) => {
        const n31 = document.createElement('p')
        n31.setAttribute('data-slot', "brush-area-chart-tip-row")
        const n32 = document.createElement('i')
        n32.setAttribute('aria-hidden', "true")
        n31.append(n32)
        const n33 = document.createElement('span')
        const n34 = document.createTextNode('')
        n33.append(n34)
        n31.append(n33)
        const n35 = document.createElement('b')
        const n36 = document.createTextNode('')
        n35.append(n36)
        n31.append(n35)
        const n37 = document.createComment('if')
        const n37show = toggle(n37, () => {
          const n38 = document.createElement('em')
          const n39 = document.createTextNode('')
          n38.append(n39)
          return { nodes: [n38], update: () => {
            n39.data = text(r.range)
          } }
        }, undefined)
        n31.append(n37)
        const update = (next: any) => {
          r = next
          n31.style.setProperty('--c', text(r.color))
          n34.data = text(r.label)
          n36.data = text(r.value)
          n37show(Boolean(r.range))
        }
        update(r)
        return { node: n31, update }
      })
      n27.append(n30)
      n24.append(n27)
      return { nodes: [n24], update: () => {
        attr(n24, 'data-side', state.tip?.side ?? 'right')
        n24.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n25list((state.tip?.rows ?? []))
        n29.data = text(state.tip?.label ?? '')
        n30list((state.tip?.rows ?? []))
      } }
    }, undefined)
    n6.append(n23)
    n0.append(n6)
    const n40 = document.createElement('div')
    n40.setAttribute('data-slot', "brush-area-chart-labels")
    n40.setAttribute('aria-hidden', "true")
    const n41 = document.createComment('each')
    const n41list = keyed(n41, (l: any) => l.id, (l: any) => {
      const n42 = document.createElement('span')
      n42.setAttribute('data-slot', "brush-area-chart-label")
      const n43 = document.createTextNode('')
      n42.append(n43)
      const update = (next: any) => {
        l = next
        n42.style.setProperty('--x', text(l.x + '%'))
        n43.data = text(l.label)
      }
      update(l)
      return { node: n42, update }
    })
    n40.append(n41)
    n0.append(n40)
    const n44 = document.createElement('div')
    n44.setAttribute('data-slot', "brush-area-chart-navigator")
    n44.setAttribute('role', "group")
    n44.setAttribute('aria-label', "Range in view")
    const n45 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n45.setAttribute('data-slot', "brush-area-chart-mini")
    n45.setAttribute('viewBox', "0 0 100 100")
    n45.setAttribute('preserveAspectRatio', "none")
    n45.setAttribute('aria-hidden', "true")
    const n46 = document.createComment('each')
    const n46list = keyed(n46, (m: any) => m.id, (m: any) => {
      const n47 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n47.setAttribute('data-slot', "brush-area-chart-mini-line")
      const update = (next: any) => {
        m = next
        attr(n47, 'd', m.line)
        attr(n47, 'data-off', m.on ? undefined : '')
        n47.style.setProperty('--c', text(m.color))
      }
      update(m)
      return { node: n47, update }
    })
    n45.append(n46)
    n44.append(n45)
    const n48 = document.createElement('div')
    n48.setAttribute('data-slot', "brush-area-chart-window")
    n48.setAttribute('tabindex', "0")
    n48.setAttribute('role', "slider")
    n48.setAttribute('aria-label', "Pan the range")
    n48.setAttribute('aria-valuemin', "0")
    n44.append(n48)
    const n49 = document.createElement('span')
    n49.setAttribute('data-slot', "brush-area-chart-handle")
    n49.setAttribute('data-edge', "start")
    n49.setAttribute('tabindex', "0")
    n49.setAttribute('role', "slider")
    n49.setAttribute('aria-label', "Start of the range")
    n49.setAttribute('aria-valuemin', "0")
    n44.append(n49)
    const n50 = document.createElement('span')
    n50.setAttribute('data-slot', "brush-area-chart-handle")
    n50.setAttribute('data-edge', "end")
    n50.setAttribute('tabindex', "0")
    n50.setAttribute('role', "slider")
    n50.setAttribute('aria-label', "End of the range")
    n50.setAttribute('aria-valuemin', "0")
    n44.append(n50)
    n0.append(n44)
    const n51 = document.createElement('p')
    n51.setAttribute('data-slot', "brush-area-chart-range")
    n51.setAttribute('aria-live', "polite")
    const n52 = document.createElement('span')
    const n53 = document.createTextNode('')
    n52.append(n53)
    n51.append(n52)
    const n54 = document.createComment('if')
    const n54show = toggle(n54, () => {
      const n55 = document.createElement('button')
      n55.setAttribute('type', "button")
      n55.setAttribute('data-slot', "brush-area-chart-reset")
      n55.addEventListener('click', () => controller.reset())
      const n56 = document.createTextNode('')
      n55.append(n56)
      return { nodes: [n55], update: () => {
        n56.data = text('Show all')
      } }
    }, undefined)
    n51.append(n54)
    n0.append(n51)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-dragging', state.dragging || undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.legend)
      attr(n6, 'aria-label', state.summary)
      n7list(state.ticks)
      n12list(state.paths)
      n16list(state.paths)
      n23show(Boolean(state.tip))
      n41list(state.labels)
      n44.style.setProperty('--left', text(state.window.left))
      n44.style.setProperty('--width', text(state.window.width))
      n46list(state.mini)
      attr(n48, 'aria-valuenow', state.window.start)
      attr(n48, 'aria-valuemax', state.window.max)
      attr(n48, 'aria-valuetext', state.window.from + ' to ' + state.window.to)
      attr(n48, 'data-full', state.window.full ? '' : undefined)
      attr(n49, 'aria-valuenow', state.window.start)
      attr(n49, 'aria-valuemax', state.window.max)
      attr(n49, 'aria-valuetext', state.window.from)
      attr(n50, 'aria-valuenow', state.window.end)
      attr(n50, 'aria-valuemax', state.window.max)
      attr(n50, 'aria-valuetext', state.window.to)
      n53.data = text(state.window.from + ' – ' + state.window.to)
      n54show(Boolean(!state.window.full))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'brush-area-chart', controller: controller, agent: {'actions':{'zoom':'Show only rows from a start index to an end index.','reset':'Show the whole series again.','toggle':'Hide or show one series: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBrushAreaChart(tag = 'us-brush-area-chart') {
  if (!customElements.get(tag)) customElements.define(tag, BrushAreaChartElement)
}
