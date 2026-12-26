// Generated from registry/box-plot-chart/box-plot-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.
// <us-box-plot-chart>: set `data`, `label`, `format` as properties, listen for  (the event's detail).
import { createBoxPlotChart, type BoxGroup } from '@uispace/core/box-plot-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class BoxPlotChartElement extends HTMLElement {

  #controller = createBoxPlotChart({
    data: [] as BoxGroup[],
    label: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: BoxGroup[] = [] as BoxGroup[]
  get data(): BoxGroup[] { return this.#data }
  set data(value: BoxGroup[]) {
    this.#data = value
    this.#controller.setData(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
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
    n0.setAttribute('data-slot', "box-plot-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "box-plot-chart-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "chart")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (tick: any) => tick.id, (tick: any) => {
      const n3 = document.createElement('span')
      n3.setAttribute('data-slot', "box-plot-chart-tick")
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
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "box-plot-chart-groups")
    n5.setAttribute('aria-hidden', "true")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (b: any) => b.id, (b: any) => {
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "box-plot-chart-group")
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "box-plot-chart-whisker")
      n7.append(n8)
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "box-plot-chart-box")
      n7.append(n9)
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "box-plot-chart-median")
      n7.append(n10)
      const n11 = document.createComment('each')
      const n11list = keyed(n11, (o: any) => o.id, (o: any) => {
        const n12 = document.createElement('span')
        n12.setAttribute('data-slot', "box-plot-chart-outlier")
        const update = (next: any) => {
          o = next
          n12.style.setProperty('--y', text(o.y))
        }
        update(o)
        return { node: n12, update }
      })
      n7.append(n11)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "box-plot-chart-label")
      const n14 = document.createTextNode('')
      n13.append(n14)
      n7.append(n13)
      const update = (next: any) => {
        b = next
        attr(n7, 'data-active', b.active ? '' : undefined)
        attr(n7, 'data-dim', b.dim ? '' : undefined)
        n7.style.setProperty('--c', text(b.color))
        n7.style.setProperty('--i', text(b.index))
        n7.style.setProperty('--max', text(b.max))
        n7.style.setProperty('--q3', text(b.q3))
        n7.style.setProperty('--median', text(b.median))
        n7.style.setProperty('--q1', text(b.q1))
        n7.style.setProperty('--min', text(b.min))
        n11list(b.outliers)
        n14.data = text(b.label)
      }
      update(b)
      return { node: n7, update }
    })
    n5.append(n6)
    n1.append(n5)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('div')
      n16.setAttribute('data-slot', "box-plot-chart-tip")
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createElement('small')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createComment('each')
      const n19list = keyed(n19, (r: any) => r.id, (r: any) => {
        const n20 = document.createElement('p')
        n20.setAttribute('data-slot', "box-plot-chart-tip-row")
        const n21 = document.createElement('span')
        const n22 = document.createTextNode('')
        n21.append(n22)
        n20.append(n21)
        const n23 = document.createElement('b')
        const n24 = document.createTextNode('')
        n23.append(n24)
        n20.append(n23)
        const update = (next: any) => {
          r = next
          n22.data = text(r.label)
          n24.data = text(r.value)
        }
        update(r)
        return { node: n20, update }
      })
      n16.append(n19)
      const n25 = document.createComment('if')
      const n25show = toggle(n25, () => {
        const n26 = document.createElement('em')
        const n27 = document.createTextNode('')
        n26.append(n27)
        return { nodes: [n26], update: () => {
          n27.data = text(state.tip?.extra ?? '')
        } }
      }, undefined)
      n16.append(n25)
      return { nodes: [n16], update: () => {
        attr(n16, 'data-side', state.tip?.side ?? 'right')
        n16.style.setProperty('--x', text((state.tip?.x ?? 0) + '%'))
        n18.data = text(state.tip?.label ?? '')
        n19list((state.tip?.rows ?? []))
        n25show(Boolean(state.tip?.extra))
      } }
    }, undefined)
    n1.append(n15)
    n0.append(n1)
    const n28 = document.createComment('if')
    const n28show = toggle(n28, () => {
      const n29 = document.createElement('figcaption')
      n29.setAttribute('data-slot', "box-plot-chart-caption")
      const n30 = document.createTextNode('')
      n29.append(n30)
      return { nodes: [n29], update: () => {
        n30.data = text(state.label)
      } }
    }, undefined)
    n0.append(n28)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n2list(state.ticks)
      n6list(state.boxes)
      n15show(Boolean(state.tip))
      n28show(Boolean(state.label))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'box-plot-chart', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineBoxPlotChart(tag = 'us-box-plot-chart') {
  if (!customElements.get(tag)) customElements.define(tag, BoxPlotChartElement)
}
