// Generated from registry/quake-watch/quake-watch.spec.mjs: edit the spec, then run `pnpm generate`.
// A heatmap of where earthquakes cluster, on a globe, with a magnitude filter that thins the heat and the strongest of them listed beside it.
// <us-quake-watch>: set `heading`, `subheading`, `points`, `label`, `thresholds`, `minimum` as properties, listen for "filter" (the event's detail).
import { createQuakeWatch, type MapPoint } from '@uispace/maps/blocks/quake-watch'
import { attr, text, toggle } from '@uispace/web/render'
import { defineToggleGroup } from './toggle-group'
import { defineHeatmapMap } from './heatmap-map'
import { defineBarList } from './bar-list'

export class QuakeWatchElement extends HTMLElement {

  #controller = createQuakeWatch({
    heading: undefined,
    subheading: undefined,
    points: [] as MapPoint[],
    label: undefined,
    thresholds: undefined,
    minimum: undefined,
    onFilter: (detail) => this.dispatchEvent(new CustomEvent('filter', { detail })),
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

  #points: MapPoint[] = [] as MapPoint[]
  get points(): MapPoint[] { return this.#points }
  set points(value: MapPoint[]) {
    this.#points = value
    this.#controller.setPoints(value)
  }

  #label?: string
  get label(): string | undefined { return this.#label }
  set label(value: string | undefined) {
    this.#label = value
    this.#controller.setLabel(value)
  }

  #thresholds?: number[]
  get thresholds(): number[] | undefined { return this.#thresholds }
  set thresholds(value: number[] | undefined) {
    this.#thresholds = value
    this.#controller.setThresholds(value)
  }

  #minimum?: number
  get minimum(): number | undefined { return this.#minimum }
  set minimum(value: number | undefined) {
    this.#minimum = value
    this.#controller.setMinimum(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineToggleGroup()
    defineHeatmapMap()
    defineBarList()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "quake-watch")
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
    n7.setAttribute('data-slot', "quake-watch-bar")
    const n8 = document.createElement('us-toggle-group') as any
    n8.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.filter($event.value) })
    n7.append(n8)
    const n9 = document.createElement('small')
    const n10 = document.createTextNode('')
    n9.append(n10)
    n7.append(n9)
    n0.append(n7)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "quake-watch-grid")
    const n12 = document.createElement('article')
    n12.setAttribute('data-slot', "block-panel")
    n12.setAttribute('data-panel', "map")
    const n13 = document.createElement('header')
    n13.setAttribute('data-slot', "block-panel-head")
    const n14 = document.createElement('h3')
    const n15 = document.createTextNode("Where the ground shook")
    n14.append(n15)
    n13.append(n14)
    n12.append(n13)
    const n16 = document.createElement('us-heatmap-map') as any
    n12.append(n16)
    n11.append(n12)
    const n17 = document.createElement('article')
    n17.setAttribute('data-slot', "block-panel")
    n17.setAttribute('data-panel', "strongest")
    const n18 = document.createElement('header')
    n18.setAttribute('data-slot', "block-panel-head")
    const n19 = document.createElement('h3')
    const n20 = document.createTextNode("Strongest")
    n19.append(n20)
    n18.append(n19)
    n17.append(n18)
    const n21 = document.createComment('if')
    const n21show = toggle(n21, () => {
      const n22 = document.createElement('p')
      n22.setAttribute('data-slot', "block-note")
      const n23 = document.createTextNode('')
      n22.append(n23)
      return { nodes: [n22], update: () => {
        n23.data = text(state.strongestTitle)
      } }
    }, undefined)
    n17.append(n21)
    const n24 = document.createElement('us-bar-list') as any
    n24.valueLabel = "Magnitude"
    n17.append(n24)
    n11.append(n17)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n8.items !== (state.filters)) n8.items = state.filters
      if (n8.value !== (state.filter)) n8.value = state.filter
      n10.data = text(state.count)
      if (n16.points !== (state.points)) n16.points = state.points
      if (n16.label !== (state.label)) n16.label = state.label
      if (n16.globe !== (true)) n16.globe = true
      if (n16.format !== (state.format)) n16.format = state.format
      n21show(Boolean(state.strongestTitle))
      if (n24.data !== (state.strongest)) n24.data = state.strongest
      if (n24.limit !== (6)) n24.limit = 6
      if (n24.format !== (state.format)) n24.format = state.format
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'quake-watch', controller: controller, agent: {'actions':{'filter':'Keep earthquakes of at least a magnitude: pass it in a list, like [\'5\'].'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineQuakeWatch(tag = 'us-quake-watch') {
  if (!customElements.get(tag)) customElements.define(tag, QuakeWatchElement)
}
