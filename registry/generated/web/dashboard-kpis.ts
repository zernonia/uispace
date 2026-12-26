// Generated from registry/dashboard-kpis/dashboard-kpis.spec.mjs: edit the spec, then run `pnpm generate`.
// A row of metric cards for a dashboard: numbers count up as it appears, each with its change and a sparkline of the trend.
// <us-dashboard-kpis>: set `heading`, `items` as properties, listen for  (the event's detail).
import { createDashboardKpis, type Kpi } from '@uispace/core/blocks/dashboard-kpis'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineSparkline } from './sparkline'

export class DashboardKpisElement extends HTMLElement {

  #controller = createDashboardKpis({
    heading: undefined,
    items: [] as Kpi[],
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading?: string
  get heading(): string | undefined { return this.#heading }
  set heading(value: string | undefined) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #items: Kpi[] = [] as Kpi[]
  get items(): Kpi[] { return this.#items }
  set items(value: Kpi[]) {
    this.#items = value
    this.#controller.setItems(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineSparkline()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-kpis")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('h2')
      n2.setAttribute('data-slot', "dashboard-heading")
      const n3 = document.createTextNode('')
      n2.append(n3)
      return { nodes: [n2], update: () => {
        n3.data = text(state.heading)
      } }
    }, undefined)
    n0.append(n1)
    const n4 = document.createElement('ul')
    n4.setAttribute('data-slot', "dashboard-kpis-list")
    const n5 = document.createComment('each')
    const n5list = keyed(n5, (k: any) => k.id, (k: any) => {
      const n6 = document.createElement('li')
      n6.setAttribute('data-slot', "dashboard-kpis-card")
      const n7 = document.createElement('p')
      n7.setAttribute('data-slot', "dashboard-kpis-label")
      const n8 = document.createTextNode('')
      n7.append(n8)
      n6.append(n7)
      const n9 = document.createElement('p')
      n9.setAttribute('data-slot', "dashboard-kpis-value")
      const n10 = document.createElement('span')
      n10.setAttribute('data-slot', "sr-only")
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('span')
      n12.setAttribute('aria-hidden', "true")
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      n6.append(n9)
      const n14 = document.createElement('div')
      n14.setAttribute('data-slot', "dashboard-kpis-foot")
      const n15 = document.createElement('p')
      n15.setAttribute('data-slot', "dashboard-delta")
      const n16 = document.createElement('span')
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "sr-only")
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      n14.append(n15)
      const n20 = document.createElement('us-sparkline') as any
      n14.append(n20)
      n6.append(n14)
      const n21 = document.createComment('if')
      const n21show = toggle(n21, () => {
        const n22 = document.createElement('p')
        n22.setAttribute('data-slot', "dashboard-kpis-hint")
        const n23 = document.createTextNode('')
        n22.append(n23)
        return { nodes: [n22], update: () => {
          n23.data = text(k.hint)
        } }
      }, undefined)
      n6.append(n21)
      const update = (next: any) => {
        k = next
        n6.style.setProperty('--i', text(k.index))
        n8.data = text(k.label)
        n11.data = text(k.final)
        n13.data = text(k.text)
        attr(n15, 'data-up', k.good ? '' : undefined)
        n17.data = text(k.delta)
        n19.data = text(k.deltaLabel)
        if (n20.data !== (k.trend)) n20.data = k.trend
        if (n20.label !== (k.label)) n20.label = k.label
        if (n20.tone !== (k.tone)) n20.tone = k.tone
        n21show(Boolean(k.hint))
      }
      update(k)
      return { node: n6, update }
    })
    n4.append(n5)
    n0.append(n4)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n5list(state.items)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-kpis', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardKpis(tag = 'us-dashboard-kpis') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardKpisElement)
}
