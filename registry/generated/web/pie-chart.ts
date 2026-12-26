// Generated from registry/pie-chart/pie-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.
// <us-pie-chart>: set `data`, `format` as properties, listen for  (the event's detail).
import { createPieChart, type PieDatum } from '@uispace/core/pie-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class PieChartElement extends HTMLElement {

  #controller = createPieChart({
    data: [] as PieDatum[],
    format: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #data: PieDatum[] = [] as PieDatum[]
  get data(): PieDatum[] { return this.#data }
  set data(value: PieDatum[]) {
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
    n0.setAttribute('data-slot', "pie-chart")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "pie-chart-plot")
    n1.setAttribute('tabindex', "0")
    n1.setAttribute('role', "application")
    n1.setAttribute('aria-roledescription', "chart")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('data-slot', "pie-chart-svg")
    n2.setAttribute('viewBox', "0 0 200 200")
    n2.setAttribute('aria-hidden', "true")
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (s: any) => s.id, (s: any) => {
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n4.setAttribute('data-slot', "pie-chart-slice")
      const update = (next: any) => {
        s = next
        attr(n4, 'd', s.path)
        attr(n4, 'data-active', s.active ? '' : undefined)
        attr(n4, 'data-dim', s.dim ? '' : undefined)
        n4.style.setProperty('--c', text(s.color))
        n4.style.setProperty('--dx', text(s.dx))
        n4.style.setProperty('--dy', text(s.dy))
      }
      update(s)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n5 = document.createComment('if')
    const n5show = toggle(n5, () => {
      const n6 = document.createElement('div')
      n6.setAttribute('data-slot', "pie-chart-tip")
      n6.setAttribute('aria-hidden', "true")
      const n7 = document.createElement('small')
      const n8 = document.createTextNode('')
      n7.append(n8)
      n6.append(n7)
      const n9 = document.createElement('b')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n6.append(n9)
      const n11 = document.createElement('span')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n6.append(n11)
      return { nodes: [n6], update: () => {
        n8.data = text(state.tip?.label ?? '')
        n10.data = text(state.tip?.share ?? '')
        n12.data = text(state.tip?.value ?? '')
      } }
    }, undefined)
    n1.append(n5)
    n0.append(n1)
    const n13 = document.createElement('ul')
    n13.setAttribute('data-slot', "pie-chart-legend")
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (s: any) => s.id, (s: any) => {
      const n15 = document.createElement('li')
      const n16 = document.createElement('button')
      n16.setAttribute('type', "button")
      n16.setAttribute('data-slot', "pie-chart-entry")
      n16.addEventListener('pointerenter', () => controller.highlight(s.index))
      n16.addEventListener('pointerleave', () => controller.highlight(-1))
      n16.addEventListener('focus', () => controller.highlight(s.index))
      n16.addEventListener('blur', () => controller.highlight(-1))
      const n17 = document.createElement('i')
      n17.setAttribute('aria-hidden', "true")
      n16.append(n17)
      const n18 = document.createElement('span')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n16.append(n18)
      const n20 = document.createElement('b')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n16.append(n20)
      n15.append(n16)
      const update = (next: any) => {
        s = next
        attr(n16, 'data-active', s.active ? '' : undefined)
        n16.style.setProperty('--c', text(s.color))
        n19.data = text(s.label)
        n21.data = text(s.share)
      }
      update(s)
      return { node: n15, update }
    })
    n13.append(n14)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n3list(state.slices)
      n5show(Boolean(state.tip))
      n14list(state.slices)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pie-chart', controller: controller, agent: {'actions':{'highlight':'Pull out one slice and show its share by its index; -1 clears it.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePieChart(tag = 'us-pie-chart') {
  if (!customElements.get(tag)) customElements.define(tag, PieChartElement)
}
