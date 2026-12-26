// Generated from registry/agenda/agenda.spec.mjs: edit the spec, then run `pnpm generate`.
// A day agenda: events placed on an hour grid by their times, a line for now, and the chosen event lifted with its details.
// <us-agenda>: set `events`, `day`, `from`, `to`, `now` as properties, listen for "select" (the event's detail).
import { createAgenda, type AgendaEvent } from '@uispace/core/agenda'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class AgendaElement extends HTMLElement {

  #controller = createAgenda({
    events: [] as AgendaEvent[],
    day: undefined,
    from: undefined,
    to: undefined,
    now: undefined,
    onSelect: (detail) => this.dispatchEvent(new CustomEvent('select', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #events: AgendaEvent[] = [] as AgendaEvent[]
  get events(): AgendaEvent[] { return this.#events }
  set events(value: AgendaEvent[]) {
    this.#events = value
    this.#controller.setEvents(value)
  }

  #day?: string
  get day(): string | undefined { return this.#day }
  set day(value: string | undefined) {
    this.#day = value
    this.#controller.setDay(value)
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

  #now?: string
  get now(): string | undefined { return this.#now }
  set now(value: string | undefined) {
    this.#now = value
    this.#controller.setNow(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "agenda")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "agenda-head")
    const n2 = document.createElement('h3')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('small')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('div')
    n6.setAttribute('data-slot', "agenda-grid")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (h: any) => h.id, (h: any) => {
      const n8 = document.createElement('span')
      n8.setAttribute('data-slot', "agenda-hour")
      const n9 = document.createTextNode('')
      n8.append(n9)
      const update = (next: any) => {
        h = next
        n8.style.setProperty('--top', text(h.top))
        n9.data = text(h.label)
      }
      update(h)
      return { node: n8, update }
    })
    n6.append(n7)
    const n10 = document.createComment('if')
    const n10show = toggle(n10, () => {
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "agenda-now")
      n11.setAttribute('aria-hidden', "true")
      const n12 = document.createElement('i')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      return { nodes: [n11], update: () => {
        n11.style.setProperty('--top', text(state.now))
        n13.data = text(state.nowLabel)
      } }
    }, undefined)
    n6.append(n10)
    const n14 = document.createComment('each')
    const n14list = keyed(n14, (e: any) => e.id, (e: any) => {
      const n15 = document.createElement('button')
      n15.setAttribute('type', "button")
      n15.setAttribute('data-slot', "agenda-event")
      n15.addEventListener('click', () => controller.select(e.id))
      const n16 = document.createElement('b')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n15.append(n16)
      const n18 = document.createElement('small')
      const n19 = document.createTextNode('')
      n18.append(n19)
      const n20 = document.createComment('if')
      const n20show = toggle(n20, () => {
        const n21 = document.createTextNode(" · ")
        const n22 = document.createTextNode('')
        return { nodes: [n21, n22], update: () => {
          n22.data = text(e.where)
        } }
      }, undefined)
      n18.append(n20)
      n15.append(n18)
      const update = (next: any) => {
        e = next
        attr(n15, 'data-tone', e.tone)
        attr(n15, 'aria-pressed', e.on ? 'true' : 'false')
        n15.style.setProperty('--top', text(e.top))
        n15.style.setProperty('--h', text(e.height))
        n15.style.setProperty('--i', text(e.i))
        n17.data = text(e.title)
        n19.data = text(e.time)
        n20show(Boolean(e.where))
      }
      update(e)
      return { node: n15, update }
    })
    n6.append(n14)
    n0.append(n6)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.day)
      n5.data = text(state.count)
      n7list(state.hours)
      n10show(Boolean(state.hasNow))
      n14list(state.events)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'agenda', controller: controller, agent: {'actions':{'select':'Lift an event to show its details: pass the event id.'}} })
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

export function defineAgenda(tag = 'us-agenda') {
  if (!customElements.get(tag)) customElements.define(tag, AgendaElement)
}
