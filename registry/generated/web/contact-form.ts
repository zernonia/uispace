// Generated from registry/contact-form/contact-form.spec.mjs: edit the spec, then run `pnpm generate`.
// Contact details beside a form that checks each field on submit, shows what to fix, and thanks the sender when it is sent.
// <us-contact-form>: set `title`, `subtitle`, `details` as properties, listen for "send" (the event's detail).
import { createContactForm, type ContactDetail } from '@uispace/core/blocks/contact-form'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class ContactFormElement extends HTMLElement {

  #controller = createContactForm({
    title: undefined as unknown as string,
    subtitle: undefined,
    details: undefined,
    onSend: (detail) => this.dispatchEvent(new CustomEvent('send', { detail })),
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

  #details?: ContactDetail[]
  get details(): ContactDetail[] | undefined { return this.#details }
  set details(value: ContactDetail[] | undefined) {
    this.#details = value
    this.#controller.setDetails(value)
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
    n0.setAttribute('data-slot', "contact-form")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "contact-form-layout")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "contact-form-info")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('p')
    const n6 = document.createTextNode('')
    n5.append(n6)
    n2.append(n5)
    const n7 = document.createElement('dl')
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (d: any) => d.id, (d: any) => {
      const n9 = document.createElement('div')
      const n10 = document.createElement('dt')
      const n11 = document.createTextNode('')
      n10.append(n11)
      n9.append(n10)
      const n12 = document.createElement('dd')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n9.append(n12)
      const update = (next: any) => {
        d = next
        n11.data = text(d.label)
        n13.data = text(d.value)
      }
      update(d)
      return { node: n9, update }
    })
    n7.append(n8)
    n2.append(n7)
    n1.append(n2)
    const n14 = document.createComment('if')
    const n14show = toggle(n14, () => {
      const n15 = document.createElement('form')
      n15.setAttribute('data-slot', "contact-form-form")
      n15.setAttribute('novalidate', "")
      const n16 = document.createElement('label')
      n16.setAttribute('data-slot', "contact-form-field")
      const n17 = document.createElement('span')
      const n18 = document.createTextNode("Name")
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('input')
      n19.setAttribute('name', "name")
      n19.setAttribute('autocomplete', "name")
      n19.setAttribute('data-slot', "input")
      n16.append(n19)
      const n20 = document.createElement('small')
      const n21 = document.createTextNode('')
      n20.append(n21)
      n16.append(n20)
      n15.append(n16)
      const n22 = document.createElement('label')
      n22.setAttribute('data-slot', "contact-form-field")
      const n23 = document.createElement('span')
      const n24 = document.createTextNode("Email")
      n23.append(n24)
      n22.append(n23)
      const n25 = document.createElement('input')
      n25.setAttribute('name', "email")
      n25.setAttribute('type', "email")
      n25.setAttribute('autocomplete', "email")
      n25.setAttribute('data-slot', "input")
      n22.append(n25)
      const n26 = document.createElement('small')
      const n27 = document.createTextNode('')
      n26.append(n27)
      n22.append(n26)
      n15.append(n22)
      const n28 = document.createElement('label')
      n28.setAttribute('data-slot', "contact-form-field")
      const n29 = document.createElement('span')
      const n30 = document.createTextNode("Message")
      n29.append(n30)
      n28.append(n29)
      const n31 = document.createElement('textarea')
      n31.setAttribute('name', "message")
      n31.setAttribute('data-slot', "textarea")
      n28.append(n31)
      const n32 = document.createElement('small')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n28.append(n32)
      n15.append(n28)
      const n34 = document.createElement('button')
      n34.setAttribute('type', "submit")
      n34.setAttribute('data-slot', "button")
      n34.setAttribute('data-variant', "solid")
      const n35 = document.createTextNode('')
      n34.append(n35)
      n15.append(n34)
      return { nodes: [n15], update: () => {
        attr(n19, 'aria-invalid', state.errors.name ? 'true' : undefined)
        n21.data = text(state.errors.name)
        attr(n25, 'aria-invalid', state.errors.email ? 'true' : undefined)
        n27.data = text(state.errors.email)
        attr(n31, 'aria-invalid', state.errors.message ? 'true' : undefined)
        n33.data = text(state.errors.message)
        n34.toggleAttribute('disabled', Boolean(state.sending))
        n35.data = text(state.sending ? 'Sending…' : 'Send message')
      } }
    }, () => {
      const n36 = document.createElement('div')
      n36.setAttribute('data-slot', "contact-form-sent")
      n36.setAttribute('role', "status")
      const n37 = document.createElement('span')
      n37.setAttribute('data-slot', "cta-email-check")
      n37.setAttribute('aria-hidden', "true")
      n36.append(n37)
      const n38 = document.createElement('b')
      const n39 = document.createTextNode("Message sent")
      n38.append(n39)
      n36.append(n38)
      const n40 = document.createElement('p')
      const n41 = document.createTextNode("Thanks for writing. We reply within one working day.")
      n40.append(n41)
      n36.append(n40)
      const n42 = document.createElement('button')
      n42.setAttribute('type', "button")
      n42.setAttribute('data-slot', "button")
      n42.setAttribute('data-variant', "outline")
      n42.addEventListener('click', () => controller.reset())
      const n43 = document.createTextNode("Send another")
      n42.append(n43)
      n36.append(n42)
      return { nodes: [n36], update: () => {
      } }
    })
    n1.append(n14)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.title)
      n6.data = text(state.subtitle)
      n8list(state.details)
      n14show(Boolean(!state.sent))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'contact-form', controller: controller, agent: {'actions':{'reset':'Clear the form to send another message.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineContactForm(tag = 'us-contact-form') {
  if (!customElements.get(tag)) customElements.define(tag, ContactFormElement)
}
