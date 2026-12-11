// Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.
// <uv-sunburst-chart>: set `data`, `label`, `format` as properties, listen for  (the event's detail).
import { createSunburstChart, type SunburstNode } from '@uiverse/core/sunburst-chart'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class SunburstChartElement extends HTMLElement {

  #given?: Node[]
  #controller = createSunburstChart({
    data: [] as SunburstNode[],
    label: undefined,
    format: undefined,
  })
  #unsubscribe?: () => void

  #data: SunburstNode[] = [] as SunburstNode[]
  get data(): SunburstNode[] { return this.#data }
  set data(value: SunburstNode[]) {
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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "sunburst-chart")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "sunburst-chart-plot")
    n1.setAttribute('role', "group")
    const n2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n2.setAttribute('data-slot', "sunburst-chart-svg")
    n2.setAttribute('viewBox', "0 0 200 200")
    n2.setAttribute('aria-hidden', "true")
    n2.addEventListener('pointerleave', () => controller.highlight(''))
    const n3 = document.createComment('each')
    const n3list = keyed(n3, (g: any) => g.id, (g: any) => {
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n4.setAttribute('data-slot', "sunburst-chart-segment")
      n4.addEventListener('pointerenter', () => controller.highlight(g.id))
      n4.addEventListener('click', () => controller.open(g.id))
      const update = (next: any) => {
        g = next
        attr(n4, 'd', g.d)
        attr(n4, 'data-depth', g.depth)
        attr(n4, 'data-open', g.open ? '' : undefined)
        attr(n4, 'data-lit', g.lit ? '' : undefined)
        attr(n4, 'data-dim', g.dim ? '' : undefined)
        n4.style.setProperty('--c', text(g.color))
      }
      update(g)
      return { node: n4, update }
    })
    n2.append(n3)
    n1.append(n2)
    const n5 = document.createElement('button')
    n5.setAttribute('type', "button")
    n5.setAttribute('data-slot', "sunburst-chart-center")
    n5.addEventListener('click', () => controller.back())
    const n6 = document.createElement('small')
    const n7 = document.createTextNode('')
    n6.append(n7)
    n5.append(n6)
    const n8 = document.createElement('b')
    const n9 = document.createTextNode('')
    n8.append(n9)
    n5.append(n8)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('span')
      const n12 = document.createTextNode('')
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n12.data = text(state.center.share)
      } }
    }, undefined)
    n5.append(n10)
    n1.append(n5)
    n0.append(n1)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "sunburst-chart-side")
    const n14 = document.createElement('p')
    n14.setAttribute('data-slot', "sunburst-chart-crumbs")
    n14.setAttribute('aria-live', "polite")
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('ul')
    n16.setAttribute('data-slot', "sunburst-chart-legend")
    const n17 = document.createComment('each')
    const n17list = keyed(n17, (l: any) => l.id, (l: any) => {
      const n18 = document.createElement('li')
      const n19 = document.createElement('button')
      n19.setAttribute('type', "button")
      n19.setAttribute('data-slot', "sunburst-chart-entry")
      n19.addEventListener('pointerenter', () => controller.highlight(l.id))
      n19.addEventListener('pointerleave', () => controller.highlight(''))
      n19.addEventListener('focus', () => controller.highlight(l.id))
      n19.addEventListener('blur', () => controller.highlight(''))
      n19.addEventListener('click', () => controller.open(l.id))
      const n20 = document.createElement('i')
      n20.setAttribute('aria-hidden', "true")
      n19.append(n20)
      const n21 = document.createElement('span')
      const n22 = document.createTextNode('')
      n21.append(n22)
      n19.append(n21)
      const n23 = document.createElement('b')
      const n24 = document.createTextNode('')
      n23.append(n24)
      n19.append(n23)
      n18.append(n19)
      const update = (next: any) => {
        l = next
        attr(n19, 'data-lit', l.lit ? '' : undefined)
        attr(n19, 'aria-disabled', l.open ? undefined : 'true')
        n19.style.setProperty('--c', text(l.color))
        n22.data = text(l.label)
        n24.data = text(l.share)
      }
      update(l)
      return { node: n18, update }
    })
    n16.append(n17)
    n13.append(n16)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-focused', state.focused ? '' : undefined)
      attr(n1, 'aria-label', state.summary)
      n3list(state.segments)
      n5.toggleAttribute('disabled', Boolean(!state.focused))
      attr(n5, 'aria-label', state.focused ? 'Back out of ' + state.crumbs : state.center.label)
      n7.data = text(state.center.label)
      n9.data = text(state.center.value)
      n10show(Boolean(state.center.share))
      n15.data = text(state.crumbs)
      n17list(state.legend)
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

export function defineSunburstChart(tag = 'uv-sunburst-chart') {
  if (!customElements.get(tag)) customElements.define(tag, SunburstChartElement)
}
