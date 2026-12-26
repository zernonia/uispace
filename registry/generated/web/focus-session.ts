// Generated from registry/focus-session/focus-session.spec.mjs: edit the spec, then run `pnpm generate`.
// A focus session: a timer beside today’s tasks; finished sessions are counted and ticked tasks fill the ring.
// <us-focus-session>: set `heading`, `subheading`, `tasks`, `minutes` as properties, listen for "session" (the event's detail).
import { createFocusSession, type Todo } from '@uispace/core/blocks/focus-session'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineTimer } from './timer'
import { defineProgressRing } from './progress-ring'
import { defineTodoCheck } from './todo-check'

export class FocusSessionElement extends HTMLElement {

  #controller = createFocusSession({
    heading: undefined,
    subheading: undefined,
    tasks: [] as Todo[],
    minutes: undefined,
    onSession: (detail) => this.dispatchEvent(new CustomEvent('session', { detail })),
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

  #tasks: Todo[] = [] as Todo[]
  get tasks(): Todo[] { return this.#tasks }
  set tasks(value: Todo[]) {
    this.#tasks = value
    this.#controller.setTasks(value)
  }

  #minutes?: number
  get minutes(): number | undefined { return this.#minutes }
  set minutes(value: number | undefined) {
    this.#minutes = value
    this.#controller.setMinutes(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineTimer()
    defineProgressRing()
    defineTodoCheck()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "focus-session")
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
    n7.setAttribute('data-slot', "focus-session-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "timer")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Focus")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('us-timer') as any
    n12.addEventListener('complete', () => { controller.complete() })
    n8.append(n12)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "focus-session-dots")
    n13.setAttribute('aria-hidden', "true")
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (d: any) => d.id, (d: any) => {
      const n15 = document.createElement('i')
      const update = (next: any) => {
        d = next
        attr(n15, 'data-on', d.on ? '' : undefined)
      }
      update(d)
      return { node: n15, update }
    })
    n13.append(n14)
    n8.append(n13)
    const n16 = document.createElement('p')
    n16.setAttribute('data-slot', "block-note")
    n16.setAttribute('aria-live', "polite")
    const n17 = document.createTextNode('')
    n16.append(n17)
    n8.append(n16)
    n7.append(n8)
    const n18 = document.createElement('article')
    n18.setAttribute('data-slot', "block-panel")
    n18.setAttribute('data-panel', "tasks")
    const n19 = document.createElement('header')
    n19.setAttribute('data-slot', "block-panel-head")
    const n20 = document.createElement('h3')
    const n21 = document.createTextNode("Today")
    n20.append(n21)
    n19.append(n20)
    n18.append(n19)
    const n22 = document.createElement('div')
    n22.setAttribute('data-slot', "focus-session-progress")
    const n23 = document.createElement('us-progress-ring') as any
    n22.append(n23)
    const n24 = document.createElement('b')
    const n25 = document.createTextNode('')
    n24.append(n25)
    n22.append(n24)
    n18.append(n22)
    const n26 = document.createElement('us-todo-check') as any
    n26.addEventListener('toggle', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.toggle($event.item.id, $event.done) })
    n18.append(n26)
    n7.append(n18)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n12.duration !== (state.duration)) n12.duration = state.duration
      n14list(state.dots)
      n17.data = text(state.sessionText)
      if (n23.value !== (state.percent)) n23.value = state.percent
      n25.data = text(state.doneText)
      if (n26.items !== (state.tasks)) n26.items = state.tasks
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'focus-session', controller: controller, agent: {'actions':{'complete':'Count one finished focus session.','toggle':'Tick or untick a task: pass its id and true or false.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineFocusSession(tag = 'us-focus-session') {
  if (!customElements.get(tag)) customElements.define(tag, FocusSessionElement)
}
