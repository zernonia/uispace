// Generated from registry/events-list/events-list.spec.mjs: edit the spec, then run `pnpm generate`.
// Upcoming events by month with date tiles; chips filter online from in person, and RSVP turns to Going while the seats left count down.
// <us-events-list>: set `heading`, `subheading`, `events`, `button`, `joined` as properties, listen for "rsvp" (the event's detail).
import { createEventsList, type EventItem } from '@uispace/core/blocks/events-list'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class EventsListElement extends HTMLElement {

  #controller = createEventsList({
    heading: undefined as unknown as string,
    subheading: undefined,
    events: [] as EventItem[],
    button: undefined,
    joined: undefined,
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

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
  }

  #joined?: string
  get joined(): string | undefined { return this.#joined }
  set joined(value: string | undefined) {
    this.#joined = value
    this.#controller.setJoined(value)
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
    n0.setAttribute('data-us', "")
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
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('ui-radio-group')
      n7.setAttribute('data-part', "events-list-chips")
      n7.setAttribute('data-variant', "chips")
      n7.setAttribute('aria-label', "Where")
      n7.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.filter($value) })
      const n8 = document.createComment('each')
      const n8list = keyed(n8, (c: any) => c.id, (c: any) => {
        const n9 = document.createElement('ui-radio')
        const n10 = document.createTextNode('')
        n9.append(n10)
        const update = (next: any) => {
          c = next
          n10.data = text(c.label)
          if ('value' in n9) { const n9$value = c.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', c.id)
        }
        update(c)
        return { node: n9, update }
      })
      n7.append(n8)
      return { nodes: [n7], update: () => {
        n8list(state.chips)
        if ('value' in n7) { const n7$value = state.filterPick; queueMicrotask(() => { if ((n7 as any).value !== n7$value) (n7 as any).value = n7$value }) } else attr(n7, 'value', state.filterPick)
      } }
    }, undefined)
    n0.append(n6)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "events-list-body")
    const n12 = document.createComment('each')
    const n12list = keyed(n12, (g: any) => g.id, (g: any) => {
      const n13 = document.createElement('section')
      n13.setAttribute('data-slot', "events-list-month")
      const n14 = document.createElement('h3')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('ul')
      const n17 = document.createComment('each')
      const n17list = keyed(n17, (e: any) => e.id, (e: any) => {
        const n18 = document.createElement('li')
        n18.setAttribute('data-slot', "events-list-event")
        const n19 = document.createElement('div')
        n19.setAttribute('data-slot', "events-list-date")
        n19.setAttribute('aria-hidden', "true")
        const n20 = document.createElement('small')
        const n21 = document.createTextNode('')
        n20.append(n21)
        n19.append(n20)
        const n22 = document.createElement('b')
        const n23 = document.createTextNode('')
        n22.append(n23)
        n19.append(n22)
        n18.append(n19)
        const n24 = document.createElement('div')
        n24.setAttribute('data-slot', "events-list-what")
        const n25 = document.createElement('b')
        const n26 = document.createTextNode('')
        n25.append(n26)
        n24.append(n25)
        const n27 = document.createElement('small')
        const n28 = document.createTextNode('')
        n27.append(n28)
        const n29 = document.createTextNode(" ")
        n27.append(n29)
        const n30 = document.createTextNode('')
        n27.append(n30)
        const n31 = document.createTextNode(" · ")
        n27.append(n31)
        const n32 = document.createTextNode('')
        n27.append(n32)
        const n33 = document.createTextNode(" · ")
        n27.append(n33)
        const n34 = document.createElement('span')
        const n35 = document.createTextNode('')
        n34.append(n35)
        n27.append(n34)
        n24.append(n27)
        n18.append(n24)
        const n36 = document.createComment('if')
        const n36show = toggle(n36, () => {
          const n37 = document.createElement('span')
          n37.setAttribute('data-slot', "events-list-seats")
          const n38 = document.createTextNode('')
          n37.append(n38)
          return { nodes: [n37], update: () => {
            attr(n37, 'data-low', e.low ? '' : undefined)
            n38.data = text(e.seats)
          } }
        }, undefined)
        n18.append(n36)
        const n39 = document.createElement('button')
        n39.setAttribute('type', "button")
        n39.setAttribute('data-slot', "events-list-rsvp")
        n39.addEventListener('click', () => controller.rsvp(e.id))
        const n40 = document.createTextNode('')
        n39.append(n40)
        n18.append(n39)
        const update = (next: any) => {
          e = next
          n18.style.setProperty('--hue', text(e.hue))
          n18.style.setProperty('--i', text(e.i))
          n21.data = text(e.month)
          n23.data = text(e.day)
          n26.data = text(e.title)
          n28.data = text(e.month)
          n30.data = text(e.day)
          n32.data = text(e.time)
          attr(n34, 'data-online', e.online ? '' : undefined)
          n35.data = text(e.where)
          n36show(Boolean(e.seats))
          attr(n39, 'aria-pressed', e.going ? 'true' : 'false')
          n39.toggleAttribute('disabled', Boolean(e.full))
          n40.data = text(e.label)
        }
        update(e)
        return { node: n18, update }
      })
      n16.append(n17)
      n13.append(n16)
      const update = (next: any) => {
        g = next
        n15.data = text(g.label)
        n17list(g.items)
      }
      update(g)
      return { node: n13, update }
    })
    n11.append(n12)
    const n41 = document.createComment('if')
    const n41show = toggle(n41, () => {
      const n42 = document.createElement('p')
      n42.setAttribute('data-slot', "events-list-empty")
      const n43 = document.createTextNode("Nothing here yet. Check back soon.")
      n42.append(n43)
      return { nodes: [n42], update: () => {
      } }
    }, undefined)
    n11.append(n41)
    n0.append(n11)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.heading)
      n5.data = text(state.subheading)
      n6show(Boolean(state.filters))
      n12list(state.groups)
      n41show(Boolean(state.empty))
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
