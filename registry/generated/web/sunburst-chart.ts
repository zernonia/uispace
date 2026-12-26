// Generated from registry/sunburst-chart/sunburst-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.
// <us-sunburst-chart>: set `data`, `label`, `format` as properties, listen for  (the event's detail).
import { createSunburstChart, type SunburstNode } from '@uispace/core/sunburst-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class SunburstChartElement extends HTMLElement {

  #controller = createSunburstChart({
    data: [] as SunburstNode[],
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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('figure')
    n0.setAttribute('data-slot', "sunburst-chart")
    n0.setAttribute('data-us', "")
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
      n4.setAttribute('aria-hidden', "true")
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
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('span')
      n7.setAttribute('data-slot', "sr-only")
      const n8 = document.createTextNode("Back out of ")
      n7.append(n8)
      const n9 = document.createTextNode('')
      n7.append(n9)
      const n10 = document.createTextNode(": ")
      n7.append(n10)
      return { nodes: [n7], update: () => {
        n9.data = text(state.crumbs)
      } }
    }, undefined)
    n5.append(n6)
    const n11 = document.createElement('small')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n5.append(n11)
    const n13 = document.createElement('b')
    const n14 = document.createTextNode('')
    n13.append(n14)
    n5.append(n13)
    const n15 = document.createComment('if')
    const n15show = toggle(n15, () => {
      const n16 = document.createElement('span')
      const n17 = document.createTextNode('')
      n16.append(n17)
      return { nodes: [n16], update: () => {
        n17.data = text(state.center.share)
      } }
    }, undefined)
    n5.append(n15)
    n1.append(n5)
    n0.append(n1)
    const n18 = document.createElement('div')
    n18.setAttribute('data-slot', "sunburst-chart-side")
    const n19 = document.createElement('p')
    n19.setAttribute('data-slot', "sunburst-chart-crumbs")
    n19.setAttribute('aria-live', "polite")
    const n20 = document.createTextNode('')
    n19.append(n20)
    n18.append(n19)
    const n21 = document.createElement('ul')
    n21.setAttribute('data-slot', "sunburst-chart-legend")
    const n22 = document.createComment('each')
    const n22list = keyed(n22, (l: any) => l.id, (l: any) => {
      const n23 = document.createElement('li')
      const n24 = document.createElement('button')
      n24.setAttribute('type', "button")
      n24.setAttribute('data-slot', "sunburst-chart-entry")
      n24.addEventListener('pointerenter', () => controller.highlight(l.id))
      n24.addEventListener('pointerleave', () => controller.highlight(''))
      n24.addEventListener('focus', () => controller.highlight(l.id))
      n24.addEventListener('blur', () => controller.highlight(''))
      n24.addEventListener('click', () => controller.open(l.id))
      const n25 = document.createElement('i')
      n25.setAttribute('aria-hidden', "true")
      n24.append(n25)
      const n26 = document.createElement('span')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n24.append(n26)
      const n28 = document.createElement('b')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n24.append(n28)
      n23.append(n24)
      const update = (next: any) => {
        l = next
        attr(n24, 'data-lit', l.lit ? '' : undefined)
        attr(n24, 'aria-disabled', l.open ? undefined : 'true')
        n24.style.setProperty('--c', text(l.color))
        n27.data = text(l.label)
        n29.data = text(l.share)
      }
      update(l)
      return { node: n23, update }
    })
    n21.append(n22)
    n18.append(n21)
    n0.append(n18)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-focused', state.focused ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'aria-label', state.summary)
      n3list(state.segments)
      n5.toggleAttribute('disabled', Boolean(!state.focused))
      n6show(Boolean(state.focused))
      n12.data = text(state.center.label)
      n14.data = text(state.center.value)
      n15show(Boolean(state.center.share))
      n20.data = text(state.crumbs)
      n22list(state.legend)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sunburst-chart', controller: controller, agent: {'actions':{'highlight':'Light a segment’s path: pass its id, or \'\' to clear.','open':'Open a segment that has children: pass its id.','back':'Go one level back out.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSunburstChart(tag = 'us-sunburst-chart') {
  if (!customElements.get(tag)) customElements.define(tag, SunburstChartElement)
}
