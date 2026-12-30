// Generated from registry/ticket-checkout/ticket-checkout.spec.mjs: edit the spec, then run `pnpm generate`.
// Ticket checkout: the card fills in as you type and turns over for the security code; paying swaps it for your ticket.
// <us-ticket-checkout>: set `heading`, `subheading`, `event`, `date`, `venue`, `price`, `currency`, `seat` as properties, listen for "pay" (the event's detail).
import { createTicketCheckout } from '@uispace/core/blocks/ticket-checkout'
import { attr, text, toggle } from '@uispace/web/render'
import { defineEventTicket } from './event-ticket'
import { defineCreditCard } from './credit-card'

export class TicketCheckoutElement extends HTMLElement {

  #controller = createTicketCheckout({
    heading: undefined,
    subheading: undefined,
    event: undefined as unknown as string,
    date: undefined as unknown as string,
    venue: undefined as unknown as string,
    price: undefined as unknown as number,
    currency: undefined,
    seat: undefined,
    onPay: (detail) => this.dispatchEvent(new CustomEvent('pay', { detail })),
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

  #price: number = undefined as unknown as number
  get price(): number { return this.#price }
  set price(value: number) {
    this.#price = value
    this.#controller.setPrice(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #seat?: string
  get seat(): string | undefined { return this.#seat }
  set seat(value: string | undefined) {
    this.#seat = value
    this.#controller.setSeat(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineEventTicket()
    defineCreditCard()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "ticket-checkout")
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
    n7.setAttribute('data-slot', "ticket-checkout-grid")
    const n8 = document.createElement('article')
    n8.setAttribute('data-slot', "block-panel")
    n8.setAttribute('data-panel', "pay")
    const n9 = document.createElement('header')
    n9.setAttribute('data-slot', "block-panel-head")
    const n10 = document.createElement('h3')
    const n11 = document.createTextNode("Payment")
    n10.append(n11)
    n9.append(n10)
    n8.append(n9)
    const n12 = document.createElement('form')
    n12.setAttribute('data-slot', "ticket-checkout-form")
    n12.setAttribute('novalidate', "")
    const n13 = document.createElement('p')
    n13.setAttribute('data-slot', "ticket-checkout-item")
    const n14 = document.createElement('b')
    const n15 = document.createTextNode('')
    n14.append(n15)
    n13.append(n14)
    const n16 = document.createElement('small')
    const n17 = document.createTextNode('')
    n16.append(n17)
    const n18 = document.createTextNode(" · ")
    n16.append(n18)
    const n19 = document.createTextNode('')
    n16.append(n19)
    n13.append(n16)
    const n20 = document.createElement('span')
    const n21 = document.createTextNode('')
    n20.append(n21)
    n13.append(n20)
    n12.append(n13)
    const n22 = document.createElement('label')
    const n23 = document.createTextNode("Name on card")
    n22.append(n23)
    const n24 = document.createElement('input')
    n24.setAttribute('data-slot', "input")
    n24.setAttribute('name', "name")
    n24.setAttribute('autocomplete', "cc-name")
    n24.setAttribute('placeholder', "Ada Lovelace")
    n22.append(n24)
    n12.append(n22)
    const n25 = document.createElement('label')
    const n26 = document.createTextNode("Card number")
    n25.append(n26)
    const n27 = document.createElement('input')
    n27.setAttribute('data-slot', "input")
    n27.setAttribute('name', "number")
    n27.setAttribute('inputmode', "numeric")
    n27.setAttribute('autocomplete', "cc-number")
    n27.setAttribute('placeholder', "4242 4242 4242 4242")
    n25.append(n27)
    n12.append(n25)
    const n28 = document.createElement('div')
    const n29 = document.createElement('label')
    const n30 = document.createTextNode("Expiry")
    n29.append(n30)
    const n31 = document.createElement('input')
    n31.setAttribute('data-slot', "input")
    n31.setAttribute('name', "expiry")
    n31.setAttribute('inputmode', "numeric")
    n31.setAttribute('autocomplete', "cc-exp")
    n31.setAttribute('placeholder', "MM/YY")
    n29.append(n31)
    n28.append(n29)
    const n32 = document.createElement('label')
    const n33 = document.createTextNode("CVC")
    n32.append(n33)
    const n34 = document.createElement('input')
    n34.setAttribute('data-slot', "input")
    n34.setAttribute('name', "cvc")
    n34.setAttribute('inputmode', "numeric")
    n34.setAttribute('autocomplete', "cc-csc")
    n34.setAttribute('placeholder', "123")
    n32.append(n34)
    n28.append(n32)
    n12.append(n28)
    const n35 = document.createComment('if')
    const n35show = toggle(n35, () => {
      const n36 = document.createElement('p')
      n36.setAttribute('data-slot', "ticket-checkout-error")
      n36.setAttribute('role', "alert")
      const n37 = document.createTextNode('')
      n36.append(n37)
      return { nodes: [n36], update: () => {
        n37.data = text(state.error)
      } }
    }, undefined)
    n12.append(n35)
    const n38 = document.createElement('button')
    n38.setAttribute('type', "submit")
    n38.setAttribute('data-slot', "button")
    n38.setAttribute('data-variant', "solid")
    n38.setAttribute('data-agent-confirm', "Pay for the ticket with the card details in the form.")
    const n39 = document.createTextNode('')
    n38.append(n39)
    n12.append(n38)
    n8.append(n12)
    n7.append(n8)
    const n40 = document.createElement('div')
    n40.setAttribute('data-slot', "ticket-checkout-stage")
    n40.setAttribute('aria-live', "polite")
    const n41 = document.createComment('if')
    const n41show = toggle(n41, () => {
      const n42 = document.createElement('us-event-ticket') as any
      return { nodes: [n42], update: () => {
        if (n42.event !== (state.event)) n42.event = state.event
        if (n42.date !== (state.date)) n42.date = state.date
        if (n42.venue !== (state.venue)) n42.venue = state.venue
        if (n42.seat !== (state.seat)) n42.seat = state.seat
        if (n42.holder !== (state.holder)) n42.holder = state.holder
        if (n42.code !== (state.code)) n42.code = state.code
      } }
    }, () => {
      const n43 = document.createElement('us-credit-card') as any
      return { nodes: [n43], update: () => {
        if (n43.number !== (state.number)) n43.number = state.number
        if (n43.name !== (state.name)) n43.name = state.name
        if (n43.expiry !== (state.expiry)) n43.expiry = state.expiry
        if (n43.cvc !== (state.cvc)) n43.cvc = state.cvc
        if (n43.flipped !== (state.flipped)) n43.flipped = state.flipped
      } }
    })
    n40.append(n41)
    n7.append(n40)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n15.data = text(state.event)
      n17.data = text(state.date)
      n19.data = text(state.venue)
      n21.data = text(state.money)
      n24.toggleAttribute('disabled', Boolean(state.paid))
      n27.toggleAttribute('disabled', Boolean(state.paid))
      n31.toggleAttribute('disabled', Boolean(state.paid))
      n34.toggleAttribute('disabled', Boolean(state.paid))
      n35show(Boolean(state.error))
      n38.toggleAttribute('disabled', Boolean(state.paid))
      n39.data = text(state.payLabel)
      n41show(Boolean(state.paid))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'ticket-checkout', controller: controller, agent: {'actions':{'pay':'Pay for the ticket with the card details in the form.'},'confirm':{'pay':'Pay for the ticket with the card details in the form.'},'secret':['number','expiry','cvc']} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineTicketCheckout(tag = 'us-ticket-checkout') {
  if (!customElements.get(tag)) customElements.define(tag, TicketCheckoutElement)
}
