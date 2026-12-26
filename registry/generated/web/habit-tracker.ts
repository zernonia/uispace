// Generated from registry/habit-tracker/habit-tracker.spec.mjs: edit the spec, then run `pnpm generate`.
// Habits for the week: tick each day, see streaks, the week’s ring and a trend per habit.
// <us-habit-tracker>: set `heading`, `subheading`, `habits`, `days` as properties, listen for "toggle" (the event's detail).
import { createHabitTracker, type Habit } from '@uispace/core/blocks/habit-tracker'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineProgressRing } from './progress-ring'
import { defineSparkline } from './sparkline'

export class HabitTrackerElement extends HTMLElement {

  #controller = createHabitTracker({
    heading: undefined,
    subheading: undefined,
    habits: [] as Habit[],
    days: undefined,
    onToggle: (detail) => this.dispatchEvent(new CustomEvent('toggle', { detail })),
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

  #habits: Habit[] = [] as Habit[]
  get habits(): Habit[] { return this.#habits }
  set habits(value: Habit[]) {
    this.#habits = value
    this.#controller.setHabits(value)
  }

  #days?: string[]
  get days(): string[] | undefined { return this.#days }
  set days(value: string[] | undefined) {
    this.#days = value
    this.#controller.setDays(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineProgressRing()
    defineSparkline()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "habit-tracker")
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
    n7.setAttribute('data-slot', "habit-tracker-grid")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "habit-tracker-ring")
    const n9 = document.createElement('us-progress-ring') as any
    n8.append(n9)
    const n10 = document.createElement('b')
    n10.setAttribute('aria-live', "polite")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n8.append(n10)
    n7.append(n8)
    const n12 = document.createElement('ul')
    n12.setAttribute('data-slot', "habit-tracker-list")
    const n13 = document.createComment('each')
    const n13list = keyed(n13, (h: any) => h.id, (h: any) => {
      const n14 = document.createElement('li')
      const n15 = document.createElement('div')
      n15.setAttribute('data-slot', "habit-tracker-name")
      const n16 = document.createElement('span')
      n16.setAttribute('aria-hidden', "true")
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('b')
      const n19 = document.createTextNode('')
      n18.append(n19)
      n15.append(n18)
      const n20 = document.createElement('small')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n15.append(n20)
      n14.append(n15)
      const n22 = document.createElement('div')
      n22.setAttribute('data-slot', "habit-tracker-days")
      n22.setAttribute('role', "group")
      const n23 = document.createComment('each')
      const n23list = keyed(n23, (c: any) => c.id, (c: any) => {
        const n24 = document.createElement('button')
        n24.setAttribute('type', "button")
        n24.setAttribute('role', "checkbox")
        n24.addEventListener('click', () => controller.toggle(c.id))
        const n25 = document.createTextNode('')
        n24.append(n25)
        const update = (next: any) => {
          c = next
          attr(n24, 'aria-checked', c.on ? 'true' : 'false')
          attr(n24, 'aria-label', c.label)
          n25.data = text(c.d)
        }
        update(c)
        return { node: n24, update }
      })
      n22.append(n23)
      n14.append(n22)
      const n26 = document.createElement('us-sparkline') as any
      n14.append(n26)
      const update = (next: any) => {
        h = next
        n17.data = text(h.icon)
        n19.data = text(h.label)
        n21.data = text(h.streak)
        attr(n22, 'aria-label', h.label)
        n23list(h.cells)
        if (n26.data !== (h.history)) n26.data = h.history
        if (n26.label !== (h.label)) n26.label = h.label
      }
      update(h)
      return { node: n14, update }
    })
    n12.append(n13)
    n7.append(n12)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.value !== (state.percent)) n9.value = state.percent
      n11.data = text(state.summary)
      n13list(state.habits)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'habit-tracker', controller: controller, agent: {'actions':{'toggle':'Tick or untick a habit on a day: pass \'habitId:dayIndex\', like \'read:2\' (days count from 0).'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineHabitTracker(tag = 'us-habit-tracker') {
  if (!customElements.get(tag)) customElements.define(tag, HabitTrackerElement)
}
