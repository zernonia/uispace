// Generated from registry/sankey-chart/sankey-chart.spec.mjs: edit the spec, then run `pnpm generate`.
// Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.
// <us-sankey-chart>: set `stops`, `flows`, `label`, `format` as properties, listen for "pick" (the event's detail).
import { createSankeyChart, type SankeyStop, type SankeyFlow } from '@uispace/core/sankey-chart'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class SankeyChartElement extends HTMLElement {

  #controller = createSankeyChart({
    stops: [] as SankeyStop[],
    flows: [] as SankeyFlow[],
    label: undefined,
    format: undefined,
    onPick: (detail) => this.dispatchEvent(new CustomEvent('pick', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #stops: SankeyStop[] = [] as SankeyStop[]
  get stops(): SankeyStop[] { return this.#stops }
  set stops(value: SankeyStop[]) {
    this.#stops = value
    this.#controller.setStops(value)
  }

  #flows: SankeyFlow[] = [] as SankeyFlow[]
  get flows(): SankeyFlow[] { return this.#flows }
  set flows(value: SankeyFlow[]) {
    this.#flows = value
    this.#controller.setFlows(value)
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
    n0.setAttribute('data-slot', "sankey-chart")
    n0.setAttribute('role', "group")
    n0.setAttribute('data-us', "")
    root = n0
    n0.addEventListener('pointerleave', () => controller.highlight(''))
    const n1 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    n1.setAttribute('data-slot', "sankey-chart-flows")
    n1.setAttribute('viewBox', "0 0 1000 460")
    n1.setAttribute('preserveAspectRatio', "none")
    n1.setAttribute('aria-hidden', "true")
    const n2 = document.createComment('each')
    const n2list = keyed(n2, (l: any) => l.id, (l: any) => {
      const n3 = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      n3.setAttribute('data-slot', "sankey-chart-flow")
      n3.addEventListener('pointerenter', () => controller.highlight(l.id))
      const n4 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n3.append(n4)
      const n5 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n5.setAttribute('data-beam', "")
      n5.setAttribute('pathLength', "100")
      n3.append(n5)
      const update = (next: any) => {
        l = next
        attr(n3, 'data-lit', l.lit ? '' : undefined)
        attr(n3, 'data-dim', l.dim ? '' : undefined)
        n3.style.setProperty('--c', text(l.color))
        n3.style.setProperty('--late', text(l.late))
        attr(n4, 'd', l.d)
        attr(n4, 'stroke-width', l.w)
        attr(n5, 'd', l.d)
        attr(n5, 'stroke-width', l.w)
      }
      update(l)
      return { node: n3, update }
    })
    n1.append(n2)
    n0.append(n1)
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (s: any) => s.id, (s: any) => {
      const n7 = document.createElement('button')
      n7.setAttribute('type', "button")
      n7.setAttribute('data-slot', "sankey-chart-stop")
      n7.addEventListener('pointerenter', () => controller.highlight(s.id))
      n7.addEventListener('focus', () => controller.highlight(s.id))
      n7.addEventListener('blur', () => controller.highlight(''))
      n7.addEventListener('click', () => controller.pick(s.id))
      const n8 = document.createElement('i')
      n8.setAttribute('aria-hidden', "true")
      n7.append(n8)
      const n9 = document.createElement('span')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n7.append(n9)
      const n11 = document.createElement('b')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n7.append(n11)
      const update = (next: any) => {
        s = next
        attr(n7, 'aria-label', s.aria)
        attr(n7, 'data-end', s.end ? '' : undefined)
        attr(n7, 'data-lit', s.lit ? '' : undefined)
        attr(n7, 'data-dim', s.dim ? '' : undefined)
        n7.style.setProperty('--c', text(s.color))
        n7.style.setProperty('--x', text(s.x))
        n7.style.setProperty('--y', text(s.y))
        n7.style.setProperty('--h', text(s.h))
        n10.data = text(s.label)
        n12.data = text(s.value)
      }
      update(s)
      return { node: n7, update }
    })
    n0.append(n6)
    const n13 = document.createComment('if')
    const n13show = toggle(n13, () => {
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "sankey-chart-tip")
      n14.setAttribute('aria-hidden', "true")
      const n15 = document.createElement('small')
      const n16 = document.createTextNode('')
      n15.append(n16)
      n14.append(n15)
      const n17 = document.createElement('b')
      const n18 = document.createTextNode('')
      n17.append(n18)
      n14.append(n17)
      const n19 = document.createElement('small')
      const n20 = document.createTextNode('')
      n19.append(n20)
      n14.append(n19)
      return { nodes: [n14], update: () => {
        n14.style.setProperty('--x', text(state.tip?.x))
        n14.style.setProperty('--y', text(state.tip?.y))
        n14.style.setProperty('--c', text(state.tip?.color))
        n16.data = text(state.tip?.title)
        n18.data = text(state.tip?.value)
        n20.data = text(state.tip?.share)
      } }
    }, undefined)
    n0.append(n13)
    const update = () => {
      state = controller.getState()
      attr(n0, 'aria-label', state.summary)
      attr(n0, 'data-shown', state.shown ? '' : undefined)
      attr(n0, 'data-busy', state.busy ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n2list(state.links)
      n6list(state.stops)
      n13show(Boolean(state.tip))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'sankey-chart', controller: controller, agent: {'actions':{'highlight':'Light a stop and what runs through it: pass its id, or \'\' to clear.','pick':'Choose a stop: pass its id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineSankeyChart(tag = 'us-sankey-chart') {
  if (!customElements.get(tag)) customElements.define(tag, SankeyChartElement)
}
