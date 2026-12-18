// Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
// <us-events-list>: set `heading`, `subheading`, `events` as properties, listen for "rsvp" (the event's detail).
import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class EventsListElement extends HTMLElement {

  #controller = createEventsList({
    heading: undefined as unknown as string,
    subheading: undefined,
    events: [] as EventItem[],
    onRsvp: (detail) => this.dispatchEvent(new CustomEvent('rsvp', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #heading: string = undefined as unknown as string
  get heading(): string { return this.#heading }
  set heading(value: string) {
    this.#heading = value
    this.#controller.setHeading(value)
  }

  #subheading?: string
  get subheading(): string | undefined { return this.#subheading }
  set subheading(value: string | undefined) {
    this.#subheading = value
    this.#controller.setSubheading(value)
  }

  #events: EventItem[] = [] as EventItem[]
  get events(): EventItem[] { return this.#events }
  set events(value: EventItem[]) {
    this.#events = value
    this.#controller.setEvents(value)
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
    n0.setAttribute('data-slot', "events-list")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "block-head")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ui-radio-group')
    n6.setAttribute('data-part', "events-list-chips")
    n6.setAttribute('data-variant', "chips")
    n6.setAttribute('aria-label', "Where")
    n6.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.filter($value) })
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (c: any) => c.id, (c: any) => {
      const n8 = document.createElement('ui-radio')
      const n9 = document.createTextNode('')
      n8.append(n9)
      const update = (next: any) => {
        c = next
        n9.data = text(c.label)
        if ('value' in n8) { const n8$value = c.id; queueMicrotask(() => { if ((n8 as any).value !== n8$value) (n8 as any).value = n8$value }) } else attr(n8, 'value', c.id)
      }
      update(c)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n10 = document.createElement('div')
    n10.setAttribute('data-slot', "events-list-body")
    const n11 = document.createComment('each')
    const n11list = keyed(n11, (g: any) => g.id, (g: any) => {
      const n12 = document.createElement('section')
      n12.setAttribute('data-slot', "events-list-month")
      const n13 = document.createElement('h3')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n12.append(n13)
      const n15 = document.createElement('ul')
      const n16 = document.createComment('each')
      const n16list = keyed(n16, (e: any) => e.id, (e: any) => {
        const n17 = document.createElement('li')
        n17.setAttribute('data-slot', "events-list-event")
        const n18 = document.createElement('div')
        n18.setAttribute('data-slot', "events-list-date")
        n18.setAttribute('aria-hidden', "true")
        const n19 = document.createElement('small')
        const n20 = document.createTextNode('')
        n19.append(n20)
        n18.append(n19)
        const n21 = document.createElement('b')
        const n22 = document.createTextNode('')
        n21.append(n22)
        n18.append(n21)
        n17.append(n18)
        const n23 = document.createElement('div')
        n23.setAttribute('data-slot', "events-list-what")
        const n24 = document.createElement('b')
        const n25 = document.createTextNode('')
        n24.append(n25)
        n23.append(n24)
        const n26 = document.createElement('small')
        const n27 = document.createTextNode('')
        n26.append(n27)
        const n28 = document.createTextNode(" ")
        n26.append(n28)
        const n29 = document.createTextNode('')
        n26.append(n29)
        const n30 = document.createTextNode(" · ")
        n26.append(n30)
        const n31 = document.createTextNode('')
        n26.append(n31)
        const n32 = document.createTextNode(" · ")
        n26.append(n32)
        const n33 = document.createElement('span')
        const n34 = document.createTextNode('')
        n33.append(n34)
        n26.append(n33)
        n23.append(n26)
        n17.append(n23)
        const n35 = document.createComment('if')
        const n35show = toggle(n35, () => {
          const n36 = document.createElement('span')
          n36.setAttribute('data-slot', "events-list-seats")
          const n37 = document.createTextNode('')
          n36.append(n37)
          return { nodes: [n36], update: () => {
            attr(n36, 'data-low', e.low ? '' : undefined)
            n37.data = text(e.seats)
          } }
        }, undefined)
        n17.append(n35)
        const n38 = document.createElement('button')
        n38.setAttribute('type', "button")
        n38.setAttribute('data-slot', "events-list-rsvp")
        n38.addEventListener('click', () => controller.rsvp(e.id))
        const n39 = document.createTextNode('')
        n38.append(n39)
        n17.append(n38)
        const update = (next: any) => {
          e = next
          n17.style.setProperty('--hue', text(e.hue))
          n17.style.setProperty('--i', text(e.i))
          n20.data = text(e.month)
          n22.data = text(e.day)
          n25.data = text(e.title)
          n27.data = text(e.month)
          n29.data = text(e.day)
          n31.data = text(e.time)
          attr(n33, 'data-online', e.online ? '' : undefined)
          n34.data = text(e.where)
          n35show(Boolean(e.seats))
          attr(n38, 'aria-pressed', e.going ? 'true' : 'false')
          n38.toggleAttribute('disabled', Boolean(e.full))
          n39.data = text(e.label)
        }
        update(e)
        return { node: n17, update }
      })
      n15.append(n16)
      n12.append(n15)
      const update = (next: any) => {
        g = next
        n14.data = text(g.label)
        n16list(g.items)
      }
      update(g)
      return { node: n12, update }
    })
    n10.append(n11)
    const n40 = document.createComment('if')
    const n40show = toggle(n40, () => {
      const n41 = document.createElement('p')
      n41.setAttribute('data-slot', "events-list-empty")
      const n42 = document.createTextNode("Nothing here yet. Check back soon.")
      n41.append(n42)
      return { nodes: [n41], update: () => {
      } }
    }, undefined)
    n10.append(n40)
    n0.append(n10)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n7list(state.chips)
      if ('value' in n6) { const n6$value = state.filterPick; queueMicrotask(() => { if ((n6 as any).value !== n6$value) (n6 as any).value = n6$value }) } else attr(n6, 'value', state.filterPick)
      n11list(state.groups)
      n40show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'events-list', controller: controller, agent: {'actions':{'filter':'Show \'all\', \'online\' or \'person\' (in person) events.','rsvp':'RSVP to an event, or take it back: pass the event id.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineEventsList(tag = 'us-events-list') {
  if (!customElements.get(tag)) customElements.define(tag, EventsListElement)
}
