// Generated from registry/credit-card/credit-card.spec.mjs: edit the spec, then run `pnpm generate`.
// A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.
// <us-credit-card>: set `number`, `name`, `expiry`, `cvc`, `flipped` as properties, listen for  (the event's detail).
import { createCreditCard } from '@uispace/core/credit-card'
import { attr, text } from '@uispace/web/render'

export class CreditCardElement extends HTMLElement {

  #controller = createCreditCard({
    number: undefined,
    name: undefined,
    expiry: undefined,
    cvc: undefined,
    flipped: undefined,
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #number?: string
  get number(): string | undefined { return this.#number }
  set number(value: string | undefined) {
    this.#number = value
    this.#controller.setNumber(value)
  }

  #name?: string
  get name(): string | undefined { return this.#name }
  set name(value: string | undefined) {
    this.#name = value
    this.#controller.setName(value)
  }

  #expiry?: string
  get expiry(): string | undefined { return this.#expiry }
  set expiry(value: string | undefined) {
    this.#expiry = value
    this.#controller.setExpiry(value)
  }

  #cvc?: string
  get cvc(): string | undefined { return this.#cvc }
  set cvc(value: string | undefined) {
    this.#cvc = value
    this.#controller.setCvc(value)
  }

  #flipped?: boolean
  get flipped(): boolean | undefined { return this.#flipped }
  set flipped(value: boolean | undefined) {
    this.#flipped = value
    this.#controller.setFlipped(value)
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
    n0.setAttribute('data-slot', "credit-card")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "credit-card-inner")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "credit-card-front")
    const n3 = document.createElement('span')
    n3.setAttribute('data-slot', "credit-card-chip")
    n3.setAttribute('aria-hidden', "true")
    n2.append(n3)
    const n4 = document.createElement('span')
    n4.setAttribute('data-slot', "credit-card-brand")
    const n5 = document.createTextNode('')
    n4.append(n5)
    n2.append(n4)
    const n6 = document.createElement('span')
    n6.setAttribute('data-slot', "credit-card-number")
    const n7 = document.createTextNode('')
    n6.append(n7)
    n2.append(n6)
    const n8 = document.createElement('div')
    n8.setAttribute('data-slot', "credit-card-row")
    const n9 = document.createElement('span')
    n9.setAttribute('data-slot', "credit-card-name")
    const n10 = document.createTextNode('')
    n9.append(n10)
    n8.append(n9)
    const n11 = document.createElement('span')
    n11.setAttribute('data-slot', "credit-card-expiry")
    const n12 = document.createTextNode('')
    n11.append(n12)
    n8.append(n11)
    n2.append(n8)
    const n13 = document.createElement('span')
    n13.setAttribute('data-slot', "credit-card-glare")
    n13.setAttribute('aria-hidden', "true")
    n2.append(n13)
    n1.append(n2)
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "credit-card-back")
    const n15 = document.createElement('span')
    n15.setAttribute('data-slot', "credit-card-stripe")
    n15.setAttribute('aria-hidden', "true")
    n14.append(n15)
    const n16 = document.createElement('div')
    n16.setAttribute('data-slot', "credit-card-signature")
    const n17 = document.createElement('span')
    n17.setAttribute('data-slot', "credit-card-cvc")
    const n18 = document.createTextNode('')
    n17.append(n18)
    n16.append(n17)
    n14.append(n16)
    n1.append(n14)
    n0.append(n1)
    const n19 = document.createElement('button')
    n19.setAttribute('type', "button")
    n19.setAttribute('data-slot', "credit-card-flip")
    n19.addEventListener('click', () => controller.flip())
    const n20 = document.createTextNode('')
    n19.append(n20)
    n0.append(n19)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-flipped', state.flipped ? '' : undefined)
      attr(n0, 'data-brand', state.brand)
      attr(n0, 'class', (this.className || undefined))
      attr(n2, 'aria-hidden', state.flipped ? 'true' : 'false')
      n5.data = text(state.brand)
      n7.data = text(state.number)
      n10.data = text(state.name)
      n12.data = text(state.expiry)
      attr(n14, 'aria-hidden', state.flipped ? 'false' : 'true')
      n18.data = text(state.cvc)
      n20.data = text(state.flipped ? 'Show front' : 'Show back')
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'credit-card', controller: controller, agent: {'actions':{'flip':'Turn the card over, to the security code or back.'},'secret':['number','expiry','cvc']} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCreditCard(tag = 'us-credit-card') {
  if (!customElements.get(tag)) customElements.define(tag, CreditCardElement)
}
