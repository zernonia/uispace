// Generated from registry/funnel-chart/funnel-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.
// <us-funnel-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createFunnelChart, type ChartDatum } from '@uispace/core/funnel-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class FunnelChartElement extends HTMLElement {

  #controller = createFunnelChart({
    data: [] as ChartDatum[],
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: ChartDatum[] = [] as ChartDatum[]
  get data(): ChartDatum[] { return this.#data }
  set data(value: ChartDatum[]) {
    this.#data = value
    this.#controller.setData(value)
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
    n0.setAttribute('data-slot', "funnel-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('ol')
    n1.setAttribute('data-slot', "funnel-chart-stages")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (st: any) => st.id, (st: any) => {
      const n3 = document.createElement('li')
      n3.setAttribute('data-slot', "funnel-chart-stage")
      const n4 = document.createComment('if')
      const n4show = toggle(n4, () => {
        const n5 = document.createElement('p')
        n5.setAttribute('data-slot', "funnel-chart-step")
        const n6 = document.createElement('b')
        const n7 = document.createTextNode('')
        n6.append(n7)
        n5.append(n6)
        const n8 = document.createTextNode(" continue · ")
        n5.append(n8)
        const n9 = document.createTextNode('')
        n5.append(n9)
        return { nodes: [n5], update: () => {
          n7.data = text(st.step)
          n9.data = text(st.drop)
        } }
      }, undefined)
      n3.append(n4)
      const n10 = document.createElement('div')
      n10.setAttribute('data-slot', "funnel-chart-row")
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "funnel-chart-label")
      const n12 = document.createTextNode('')
      n11.append(n12)
      n10.append(n11)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "funnel-chart-track")
      n13.setAttribute('aria-hidden', "true")
      const n14 = document.createElement('span')
      n14.setAttribute('data-slot', "funnel-chart-bar")
      n13.append(n14)
      n10.append(n13)
      const n15 = document.createElement('span')
      n15.setAttribute('data-slot', "funnel-chart-value")
      const n16 = document.createElement('b')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('small')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      n10.append(n15)
      n3.append(n10)
      const update = (next: any) => {
        st = next
        n3.style.setProperty('--i', text(st.index))
        n3.style.setProperty('--w', text(st.width))
        n4show(Boolean(st.step))
        n12.data = text(st.label)
        n17.data = text(st.value)
        n19.data = text(st.of)
      }
      update(st)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n20 = document.createComment('if')
    const n20show = toggle(n20, () => {
      const n21 = document.createElement('figcaption')
      n21.setAttribute('data-slot', "funnel-chart-overall")
      const n22 = document.createTextNode('')
      n21.append(n22)
      return { nodes: [n21], update: () => {
        n22.data = text(state.overall + ' of the first stage reach the last')
      } }
    }, undefined)
    n0.append(n20)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n2list(state.stages)
      n20show(Boolean(state.overall))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'funnel-chart', controller: controller, agent: {'actions':{'highlight':'Light one stage by its index; -1 clears it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFunnelChart(tag = 'us-funnel-chart') {
  if (!customElements.get(tag)) customElements.define(tag, FunnelChartElement)
}
