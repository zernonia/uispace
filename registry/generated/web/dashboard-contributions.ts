// Generated from registry/dashboard-contributions/dashboard-contributions.spec.mjs: edit the spec, then run `pnpm generate`.
// A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.
// <us-dashboard-contributions>: set `heading`, `subheading`, `days`, `languages`, `unit` as properties, listen for  (the event's detail).
import { createDashboardContributions, type HeatDatum, type BarListItem } from '@uispace/core/blocks/dashboard-contributions'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineNumberTicker } from './number-ticker'
import { defineHeatmapChart } from './heatmap-chart'
import { defineBarList } from './bar-list'

export class DashboardContributionsElement extends HTMLElement {

  #controller = createDashboardContributions({
    heading: undefined,
    subheading: undefined,
    days: [] as HeatDatum[],
    languages: [] as BarListItem[],
    unit: undefined,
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

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #days: HeatDatum[] = [] as HeatDatum[]
  get days(): HeatDatum[] { return this.#days }
  set days(value: HeatDatum[]) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #languages: BarListItem[] = [] as BarListItem[]
  get languages(): BarListItem[] { return this.#languages }
  set languages(value: BarListItem[]) {
    this.#languages = value
    this.#controller.setLanguages(value)
  }

  #unit?: string
  get unit(): string | undefined { return this.#unit }
  set unit(value: string | undefined) {
    this.#unit = value
    this.#controller.setUnit(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineNumberTicker()
    defineHeatmapChart()
    defineBarList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-contributions")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createComment('if')
    const n1show = toggle(n1, () => {
      const n2 = document.createElement('header')
      n2.setAttribute('data-slot', "block-head")
      const n3 = document.createElement('h2')
      const n4 = document.createTextNode('')
      n3.append(n4)
      n2.append(n3)
      const n5 = document.createElement('p')
      const n6 = document.createTextNode('')
      n5.append(n6)
      n2.append(n5)
      return { nodes: [n2], update: () => {
        n4.data = text(state.heading)
        n6.data = text(state.subheading)
      } }
    }, undefined)
    n0.append(n1)
    const n7 = document.createElement('div')
    n7.setAttribute('data-slot', "dashboard-contributions-top")
    const n8 = document.createElement('p')
    n8.setAttribute('data-slot', "dashboard-contributions-total")
    const n9 = document.createElement('us-number-ticker') as any
    n8.append(n9)
    const n10 = document.createElement('span')
    const n11 = document.createTextNode('')
    n10.append(n11)
    const n12 = document.createTextNode(" this half-year")
    n10.append(n12)
    n8.append(n10)
    n7.append(n8)
    const n13 = document.createElement('dl')
    n13.setAttribute('data-slot', "block-figures")
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (f: any) => f.id, (f: any) => {
      const n15 = document.createElement('div')
      const n16 = document.createElement('dt')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('dd')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      const update = (next: any) => {
        f = next
        n17.data = text(f.label)
        n19.data = text(f.value)
      }
      update(f)
      return { node: n15, update }
    })
    n13.append(n14)
    n7.append(n13)
    n0.append(n7)
    const n20 = document.createElement('div')
    n20.setAttribute('data-slot', "dashboard-contributions-grid")
    const n21 = document.createElement('article')
    n21.setAttribute('data-slot', "block-panel")
    n21.setAttribute('data-panel', "heatmap")
    const n22 = document.createElement('header')
    n22.setAttribute('data-slot', "block-panel-head")
    const n23 = document.createElement('h3')
    const n24 = document.createTextNode("Activity")
    n23.append(n24)
    n22.append(n23)
    n21.append(n22)
    const n25 = document.createElement('us-heatmap-chart') as any
    n21.append(n25)
    n20.append(n21)
    const n26 = document.createElement('article')
    n26.setAttribute('data-slot', "block-panel")
    n26.setAttribute('data-panel', "languages")
    const n27 = document.createElement('header')
    n27.setAttribute('data-slot', "block-panel-head")
    const n28 = document.createElement('h3')
    const n29 = document.createTextNode("Languages")
    n28.append(n29)
    n27.append(n28)
    n26.append(n27)
    const n30 = document.createElement('us-bar-list') as any
    n30.valueLabel = "Commits"
    n26.append(n30)
    n20.append(n26)
    n0.append(n20)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.value !== (state.total)) n9.value = state.total
      n11.data = text(state.unit)
      n14list(state.figures)
      if (n25.data !== (state.days)) n25.data = state.days
      if (n25.unit !== (state.unit)) n25.unit = state.unit
      if (n30.data !== (state.languages)) n30.data = state.languages
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-contributions', controller: controller })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardContributions(tag = 'us-dashboard-contributions') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardContributionsElement)
}
