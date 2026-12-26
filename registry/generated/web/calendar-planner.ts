// Generated from registry/calendar-planner/calendar-planner.spec.mjs: edit the spec, then run `pnpm generate`.
// A planner: a week calendar beside the day’s agenda; picking a day shows its events.
// <us-calendar-planner>: set `heading`, `subheading`, `days`, `value`, `from`, `to` as properties, listen for "select" (the event's detail).
import { createCalendarPlanner, type AgendaEvent } from '@uispace/core/blocks/calendar-planner'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineMiniCalendar } from './mini-calendar'
import { defineAgenda } from './agenda'

export class CalendarPlannerElement extends HTMLElement {

  #controller = createCalendarPlanner({
    heading: undefined,
    subheading: undefined,
    days: undefined as unknown as Record<string, AgendaEvent[]>,
    value: undefined,
    from: undefined,
    to: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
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

  #days: Record<string, AgendaEvent[]> = undefined as unknown as Record<string, AgendaEvent[]>
  get days(): Record<string, AgendaEvent[]> { return this.#days }
  set days(value: Record<string, AgendaEvent[]>) {
    this.#days = value
    this.#controller.setDays(value)
  }

  #value?: string
  get value(): string | undefined { return this.#value }
  set value(value: string | undefined) {
    this.#value = value
    this.#controller.setValue(value)
  }

  #from?: number
  get from(): number | undefined { return this.#from }
  set from(value: number | undefined) {
    this.#from = value
    this.#controller.setFrom(value)
  }

  #to?: number
  get to(): number | undefined { return this.#to }
  set to(value: number | undefined) {
    this.#to = value
    this.#controller.setTo(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineMiniCalendar()
    defineAgenda()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "calendar-planner")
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
    n7.setAttribute('data-slot', "calendar-planner-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "calendar")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("This week")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-mini-calendar') as any
    n12.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.pick($event.value) })
    n8.append(n12)
    const n13 = document.createElement('ul')
    n13.setAttribute('data-slot', "calendar-planner-busy")
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (d: any) => d.id, (d: any) => {
      const n15 = document.createElement('li')
      const n16 = document.createElement('button')
      n16.setAttribute('type', "button")
      n16.addEventListener('click', () => controller.pick(d.id))
      const n17 = document.createTextNode('')
      n16.append(n17)
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n16.append(n18)
      n15.append(n16)
      const update = (next: any) => {
        d = next
        attr(n16, 'aria-current', d.on ? 'date' : undefined)
        n17.data = text(d.label)
        n19.data = text(d.count)
      }
      update(d)
      return { node: n15, update }
    })
    n13.append(n14)
    n8.append(n13)
    n7.append(n8)
    const n20 = document.createElement('us-agenda') as any
    n7.append(n20)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.value !== (state.value)) n12.value = state.value
      n14list(state.busy)
      if (n20.events !== (state.events)) n20.events = state.events
      if (n20.day !== (state.day)) n20.day = state.day
      if (n20.from !== (state.from)) n20.from = state.from
      if (n20.to !== (state.to)) n20.to = state.to
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'calendar-planner', controller: controller, agent: {'actions':{'pick':'Show a day’s events: pass the date as YYYY-MM-DD.'}} })
    root.addEventListener('select', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCalendarPlanner(tag = 'us-calendar-planner') {
  if (!customElements.get(tag)) customElements.define(tag, CalendarPlannerElement)
}
