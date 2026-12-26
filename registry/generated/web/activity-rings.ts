// Generated from registry/activity-rings/activity-rings.spec.mjs: edit the spec, then run `pnpm generate`.
// Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.
// <us-activity-rings>: set `heading`, `subheading`, `days`, `day` as properties, listen for "daychange" (the event's detail).
import { createActivityRings, type RingDay } from '@uispace/core/blocks/activity-rings'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { definePillTabs } from './pill-tabs'
import { defineRadialBarChart } from './radial-bar-chart'
import { defineSparkline } from './sparkline'

export class ActivityRingsElement extends HTMLElement {

  #controller = createActivityRings({
    heading: undefined,
    subheading: undefined,
    days: [] as RingDay[],
    day: undefined,
    onDayChange: (detail) => this.dispatchEvent(new CustomEvent('daychange', { detail })),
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

  #days: RingDay[] = [] as RingDay[]
  get days(): RingDay[] { return this.#days }
  set days(value: RingDay[]) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #day?: string
  get day(): string | undefined { return this.#day }
  set day(value: string | undefined) {
    this.#day = value
    this.#controller.setDay(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    definePillTabs()
    defineRadialBarChart()
    defineSparkline()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "activity-rings")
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
    const n7 = document.createElement('us-pill-tabs') as any
    n7.addEventListener('change', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.item.id) })
    n0.append(n7)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "activity-rings-grid")
    const n9 = document.createElement('article')
    n9.setAttribute('data-slot', "block-panel")
    n9.setAttribute('data-panel', "rings")
    const n10 = document.createElement('header')
    n10.setAttribute('data-slot', "block-panel-head")
    const n11 = document.createElement('h3')
    const n12 = document.createTextNode("Today")
    n11.append(n12)
    n10.append(n11)
    n9.append(n10)
    const n13 = document.createElement('us-radial-bar-chart') as any
    n9.append(n13)
    n8.append(n9)
    const n14 = document.createElement('ul')
    n14.setAttribute('data-slot', "activity-rings-trends")
    const n15 = document.createComment('each')
    const n15list = keyed(n15, (t: any) => t.id, (t: any) => {
      const n16 = document.createElement('li')
      const n17 = document.createElement('div')
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n17.append(n18)
      const n20 = document.createElement('small')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n17.append(n20)
      n16.append(n17)
      const n22 = document.createElement('us-sparkline') as any
      n16.append(n22)
      const update = (next: any) => {
        t = next
        n19.data = text(t.label)
        n21.data = text(t.text)
        if (n22.data !== (t.data)) n22.data = t.data
        if (n22.label !== (t.label)) n22.label = t.label
      }
      update(t)
      return { node: n16, update }
    })
    n14.append(n15)
    n8.append(n14)
    n0.append(n8)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n7.items !== (state.tabs)) n7.items = state.tabs
      if (n7.value !== (state.dayId)) n7.value = state.dayId
      if (n13.data !== (state.rings)) n13.data = state.rings
      if (n13.label !== (state.closed)) n13.label = state.closed
      n15list(state.trends)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'activity-rings', controller: controller, agent: {'actions':{'pick':'Look at one day: pass its id from state.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineActivityRings(tag = 'us-activity-rings') {
  if (!customElements.get(tag)) customElements.define(tag, ActivityRingsElement)
}
