// Generated from registry/pricing-dial/pricing-dial.spec.mjs: edit the spec, then run `pnpm generate`.
// Pricing on a dial: turn it to set the seats, flip monthly or yearly, and the price counts to the total.
// <us-pricing-dial>: set `heading`, `subheading`, `perSeat`, `maxSeats`, `discount`, `currency` as properties, listen for "change" (the event's detail).
import { createPricingDial } from '@uispace/core/blocks/pricing-dial'
import { attr, text, toggle } from '@uispace/web/render'
import { defineAngleSlider } from './angle-slider'
import { defineToggleGroup } from './toggle-group'
import { defineNumberTicker } from './number-ticker'

export class PricingDialElement extends HTMLElement {

  #controller = createPricingDial({
    heading: undefined,
    subheading: undefined,
    perSeat: undefined as unknown as number,
    maxSeats: undefined,
    discount: undefined,
    currency: undefined,
    onChange: (detail) => this.dispatchEvent(new CustomEvent('change', { detail })),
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

  #perSeat: number = undefined as unknown as number
  get perSeat(): number { return this.#perSeat }
  set perSeat(value: number) {
    this.#perSeat = value
    this.#controller.setPerSeat(value)
  }

  #maxSeats?: number
  get maxSeats(): number | undefined { return this.#maxSeats }
  set maxSeats(value: number | undefined) {
    this.#maxSeats = value
    this.#controller.setMaxSeats(value)
  }

  #discount?: number
  get discount(): number | undefined { return this.#discount }
  set discount(value: number | undefined) {
    this.#discount = value
    this.#controller.setDiscount(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineAngleSlider()
    defineToggleGroup()
    defineNumberTicker()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "pricing-dial")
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
    n7.setAttribute('data-slot', "pricing-dial-card")
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "pricing-dial-knob")
    const n9 = document.createElement('us-angle-slider') as any
    n9.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.dial($event.value) })
    n8.append(n9)
    const n10 = document.createElement('b')
    n10.setAttribute('aria-live', "polite")
    const n11 = document.createTextNode('')
    n10.append(n11)
    n8.append(n10)
    n7.append(n8)
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "pricing-dial-price")
    const n13 = document.createElement('us-toggle-group') as any
    n13.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.billing($event.value) })
    n12.append(n13)
    const n14 = document.createElement('p')
    const n15 = document.createElement('us-number-ticker') as any
    n14.append(n15)
    const n16 = document.createElement('small')
    const n17 = document.createTextNode("/month")
    n16.append(n17)
    n14.append(n16)
    n12.append(n14)
    const n18 = document.createElement('small')
    const n19 = document.createTextNode('')
    n18.append(n19)
    n12.append(n18)
    const n20 = document.createElement('small')
    n20.setAttribute('data-slot', "pricing-dial-save")
    const n21 = document.createTextNode('')
    n20.append(n21)
    n12.append(n20)
    const n22 = document.createElement('button')
    n22.setAttribute('type', "button")
    n22.setAttribute('data-slot', "button")
    n22.setAttribute('data-variant', "solid")
    const n23 = document.createTextNode("Start free trial")
    n22.append(n23)
    n12.append(n22)
    n7.append(n12)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      if (n9.value !== (state.angle)) n9.value = state.angle
      if (n9.step !== (6)) n9.step = 6
      n11.data = text(state.seatText)
      if (n13.items !== (state.billing)) n13.items = state.billing
      if (n13.value !== (state.billingValue)) n13.value = state.billingValue
      if (n15.value !== (state.total)) n15.value = state.total
      if (n15.format !== (state.format)) n15.format = state.format
      n19.data = text(state.per)
      n21.data = text(state.saving)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'pricing-dial', controller: controller, agent: {'actions':{'billing':'Switch billing: pass [\'monthly\'] or [\'yearly\'].'}} })
    root.addEventListener('change', (e: Event) => { if (!(e instanceof CustomEvent)) e.stopPropagation() })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function definePricingDial(tag = 'us-pricing-dial') {
  if (!customElements.get(tag)) customElements.define(tag, PricingDialElement)
}
