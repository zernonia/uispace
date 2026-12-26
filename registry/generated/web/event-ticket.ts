// Generated from registry/event-ticket/event-ticket.spec.mjs: edit the spec, then run `pnpm generate`.
// An event ticket with a perforated stub that tears off and swings away, a scannable-looking pattern from its code and a gentle tilt under the pointer.
// <us-event-ticket>: set `event`, `date`, `venue`, `seat`, `holder`, `code`, `hue` as properties, listen for "tear" (the event's detail).
import { createEventTicket } from '@uispace/core/event-ticket'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class EventTicketElement extends HTMLElement {

  #controller = createEventTicket({
    event: undefined as unknown as string,
    date: undefined as unknown as string,
    venue: undefined as unknown as string,
    seat: undefined,
    holder: undefined,
    code: undefined as unknown as string,
    hue: undefined,
    onTear: (detail) => this.dispatchEvent(new CustomEvent('tear', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #event: string = undefined as unknown as string
  get event(): string { return this.#event }
  set event(value: string) {
    this.#event = value
    this.#controller.setEvent(value)
  }

  #date: string = undefined as unknown as string
  get date(): string { return this.#date }
  set date(value: string) {
    this.#date = value
    this.#controller.setDate(value)
  }

  #venue: string = undefined as unknown as string
  get venue(): string { return this.#venue }
  set venue(value: string) {
    this.#venue = value
    this.#controller.setVenue(value)
  }

  #seat?: string
  get seat(): string | undefined { return this.#seat }
  set seat(value: string | undefined) {
    this.#seat = value
    this.#controller.setSeat(value)
  }

  #holder?: string
  get holder(): string | undefined { return this.#holder }
  set holder(value: string | undefined) {
    this.#holder = value
    this.#controller.setHolder(value)
  }

  #code: string = undefined as unknown as string
  get code(): string { return this.#code }
  set code(value: string) {
    this.#code = value
    this.#controller.setCode(value)
  }

  #hue?: number
  get hue(): number | undefined { return this.#hue }
  set hue(value: number | undefined) {
    this.#hue = value
    this.#controller.setHue(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('div')
    n0.setAttribute('data-slot', "event-ticket")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "event-ticket-card")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "event-ticket-main")
    const n3 = document.createElement('small')
    n3.setAttribute('data-slot', "event-ticket-kicker")
    const n4 = document.createTextNode("Admit one")
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('h3')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    const n7 = document.createElement('dl')
    const n8 = document.createElement('div')
    const n9 = document.createElement('dt')
    const n10 = document.createTextNode("Date")
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('dd')
    const n12 = document.createTextNode('')
    n11.append(n12)
    n8.append(n11)
    n7.append(n8)
    const n13 = document.createElement('div')
    const n14 = document.createElement('dt')
    const n15 = document.createTextNode("Venue")
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('dd')
    const n17 = document.createTextNode('')
    n16.append(n17)
    n13.append(n16)
    n7.append(n13)
    const n18 = document.createComment('if')
    const n18show = toggle(n18, () => {
      const n19 = document.createElement('div')
      const n20 = document.createElement('dt')
      const n21 = document.createTextNode("Seat")
      n20.append(n21)
      n19.append(n20)
      const n22 = document.createElement('dd')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n19.append(n22)
      return { nodes: [n19], update: () => {
        n23.data = text(state.seat)
      } }
    }, undefined)
    n7.append(n18)
    const n24 = document.createComment('if')
    const n24show = toggle(n24, () => {
      const n25 = document.createElement('div')
      const n26 = document.createElement('dt')
      const n27 = document.createTextNode("Name")
      n26.append(n27)
      n25.append(n26)
      const n28 = document.createElement('dd')
      const n29 = document.createTextNode('')
      n28.append(n29)
      n25.append(n28)
      return { nodes: [n25], update: () => {
        n29.data = text(state.holder)
      } }
    }, undefined)
    n7.append(n24)
    n2.append(n7)
    n1.append(n2)
    const n30 = document.createElement('div')
    n30.setAttribute('data-slot', "event-ticket-stub")
    const n31 = document.createElement('span')
    n31.setAttribute('data-slot', "event-ticket-code")
    n31.setAttribute('aria-hidden', "true")
    const n32 = document.createComment('each')
    const n32list = keyed(n32, (c: any) => c.id, (c: any) => {
      const n33 = document.createElement('i')
      const update = (next: any) => {
        c = next
        attr(n33, 'data-on', c.on ? '' : undefined)
      }
      update(c)
      return { node: n33, update }
    })
    n31.append(n32)
    n30.append(n31)
    const n34 = document.createElement('small')
    const n35 = document.createTextNode('')
    n34.append(n35)
    n30.append(n34)
    n1.append(n30)
    n0.append(n1)
    const n36 = document.createElement('button')
    n36.setAttribute('type', "button")
    n36.setAttribute('data-slot', "button")
    n36.setAttribute('data-variant', "outline")
    n36.setAttribute('data-size', "sm")
    n36.addEventListener('click', () => controller.tear())
    const n37 = document.createTextNode('')
    n36.append(n37)
    n0.append(n36)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-torn', state.torn ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n0.style.setProperty('--hue', text(state.hue))
      n6.data = text(state.event)
      n12.data = text(state.date)
      n17.data = text(state.venue)
      n18show(Boolean(state.seat))
      n24show(Boolean(state.holder))
      n32list(state.cells)
      n35.data = text(state.code)
      n37.data = text(state.action)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'event-ticket', controller: controller, agent: {'actions':{'tear':'Tear the stub off the ticket.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineEventTicket(tag = 'us-event-ticket') {
  if (!customElements.get(tag)) customElements.define(tag, EventTicketElement)
}
