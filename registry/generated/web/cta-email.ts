// Generated from registry/cta-email/cta-email.spec.mjs: edit the spec, then run `pnpm generate`.
// A call to action with an email field that checks the address, shakes when it is wrong and turns into a thank-you with a drawn check.
// <us-cta-email>: set `title`, `subtitle`, `placeholder`, `button` as properties, listen for "subscribe" (the event's detail).
import { createCtaEmail } from '@uispace/core/blocks/cta-email'
import { attr, text, toggle } from '@uispace/web/render'

export class CtaEmailElement extends HTMLElement {

  #controller = createCtaEmail({
    title: undefined as unknown as string,
    subtitle: undefined,
    placeholder: undefined,
    button: undefined,
    onSubscribe: (detail) => this.dispatchEvent(new CustomEvent('subscribe', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #title: string = undefined as unknown as string
  get title(): string { return this.#title }
  set title(value: string) {
    this.#title = value
    this.#controller.setTitle(value)
  }

  #subtitle?: string
  get subtitle(): string | undefined { return this.#subtitle }
  set subtitle(value: string | undefined) {
    this.#subtitle = value
    this.#controller.setSubtitle(value)
  }

  #placeholder?: string
  get placeholder(): string | undefined { return this.#placeholder }
  set placeholder(value: string | undefined) {
    this.#placeholder = value
    this.#controller.setPlaceholder(value)
  }

  #button?: string
  get button(): string | undefined { return this.#button }
  set button(value: string | undefined) {
    this.#button = value
    this.#controller.setButton(value)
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
    n0.setAttribute('data-slot', "cta-email")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "cta-email-panel")
    const n2 = document.createElement('h2')
    const n3 = document.createTextNode('')
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('p')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    const n6 = document.createComment('if')
    const n6show = toggle(n6, () => {
      const n7 = document.createElement('form')
      n7.setAttribute('data-slot', "cta-email-form")
      n7.setAttribute('novalidate', "")
      const n8 = document.createElement('input')
      n8.setAttribute('data-slot', "cta-email-input")
      n8.setAttribute('type', "email")
      n8.setAttribute('name', "email")
      n8.setAttribute('autocomplete', "email")
      n8.setAttribute('aria-label', "Email address")
      n7.append(n8)
      const n9 = document.createElement('button')
      n9.setAttribute('type', "submit")
      n9.setAttribute('data-slot', "button")
      n9.setAttribute('data-variant', "solid")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n7.append(n9)
      return { nodes: [n7], update: () => {
        attr(n8, 'placeholder', state.placeholder)
        attr(n8, 'aria-invalid', state.error ? 'true' : undefined)
        n10.data = text(state.button)
      } }
    }, () => {
      const n11 = document.createElement('p')
      n11.setAttribute('data-slot', "cta-email-done")
      n11.setAttribute('role', "status")
      const n12 = document.createElement('span')
      n12.setAttribute('data-slot', "cta-email-check")
      n12.setAttribute('aria-hidden', "true")
      n11.append(n12)
      const n13 = document.createTextNode("You’re on the list. We sent a confirmation to ")
      n11.append(n13)
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      const n16 = document.createTextNode(".")
      n11.append(n16)
      return { nodes: [n11], update: () => {
        n15.data = text(state.email)
      } }
    })
    n1.append(n6)
    const n17 = document.createElement('p')
    n17.setAttribute('data-slot', "cta-email-error")
    n17.setAttribute('aria-live', "polite")
    const n18 = document.createTextNode('')
    n17.append(n18)
    n1.append(n17)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-done', state.done ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n3.data = text(state.title)
      n5.data = text(state.subtitle)
      n6show(Boolean(!state.done))
      n18.data = text(state.error)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'cta-email', controller: controller, agent: {'actions':{'reset':'Clear the form to enter another address.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCtaEmail(tag = 'us-cta-email') {
  if (!customElements.get(tag)) customElements.define(tag, CtaEmailElement)
}
