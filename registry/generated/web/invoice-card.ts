// Generated from registry/invoice-card/invoice-card.spec.mjs: edit the spec, then run `pnpm generate`.
// An invoice: the lines and totals, a link and QR code to pay, and Mark paid.
// <us-invoice-card>: set `heading`, `subheading`, `number`, `client`, `due`, `lines`, `tax`, `currency`, `link` as properties, listen for "paid" (the event's detail).
import { createInvoiceCard, type InvoiceLine } from '@uispace/core/blocks/invoice-card'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineStatus } from './status'
import { defineDataTable } from './data-table'
import { defineQrCode } from './qr-code'
import { defineClipboard } from './clipboard'

export class InvoiceCardElement extends HTMLElement {

  #controller = createInvoiceCard({
    heading: undefined,
    subheading: undefined,
    number: undefined as unknown as string,
    client: undefined as unknown as string,
    due: undefined as unknown as string,
    lines: [] as InvoiceLine[],
    tax: undefined,
    currency: undefined,
    link: undefined,
    onPaid: (detail) => this.dispatchEvent(new CustomEvent('paid', { detail })),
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

  #number: string = undefined as unknown as string
  get number(): string { return this.#number }
  set number(value: string) {
    this.#number = value
    this.#controller.setNumber(value)
  }

  #client: string = undefined as unknown as string
  get client(): string { return this.#client }
  set client(value: string) {
    this.#client = value
    this.#controller.setClient(value)
  }

  #due: string = undefined as unknown as string
  get due(): string { return this.#due }
  set due(value: string) {
    this.#due = value
    this.#controller.setDue(value)
  }

  #lines: InvoiceLine[] = [] as InvoiceLine[]
  get lines(): InvoiceLine[] { return this.#lines }
  set lines(value: InvoiceLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #tax?: number
  get tax(): number | undefined { return this.#tax }
  set tax(value: number | undefined) {
    this.#tax = value
    this.#controller.setTax(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #link?: string
  get link(): string | undefined { return this.#link }
  set link(value: string | undefined) {
    this.#link = value
    this.#controller.setLink(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return
    defineStatus()
    defineDataTable()
    defineQrCode()
    defineClipboard()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "invoice-card")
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
    const n7 = document.createElement('article')
    n7.setAttribute('data-slot', "invoice-card-sheet")
    const n8 = document.createElement('header')
    const n9 = document.createElement('div')
    const n10 = document.createElement('small')
    const n11 = document.createTextNode("Invoice")
    n10.append(n11)
    n9.append(n10)
    const n12 = document.createElement('b')
    const n13 = document.createTextNode('')
    n12.append(n13)
    n9.append(n12)
    const n14 = document.createElement('small')
    const n15 = document.createTextNode("Billed to ")
    n14.append(n15)
    const n16 = document.createTextNode('')
    n14.append(n16)
    n9.append(n14)
    n8.append(n9)
    const n17 = document.createElement('us-status') as any
    n8.append(n17)
    n7.append(n8)
    const n18 = document.createElement('us-data-table') as any
    n7.append(n18)
    const n19 = document.createElement('dl')
    n19.setAttribute('data-slot', "invoice-card-totals")
    const n20 = document.createComment('each')
    const n20list = keyed(n20, (t: any) => t.id, (t: any) => {
      const n21 = document.createElement('div')
      const n22 = document.createElement('dt')
      const n23 = document.createTextNode('')
      n22.append(n23)
      n21.append(n22)
      const n24 = document.createElement('dd')
      const n25 = document.createTextNode('')
      n24.append(n25)
      n21.append(n24)
      const update = (next: any) => {
        t = next
        n23.data = text(t.label)
        n25.data = text(t.value)
      }
      update(t)
      return { node: n21, update }
    })
    n19.append(n20)
    n7.append(n19)
    const n26 = document.createElement('footer')
    const n27 = document.createElement('us-qr-code') as any
    n27.label = "Scan to pay"
    n26.append(n27)
    const n28 = document.createElement('div')
    const n29 = document.createElement('small')
    const n30 = document.createTextNode("Pay online")
    n29.append(n30)
    n28.append(n29)
    const n31 = document.createElement('us-clipboard') as any
    n28.append(n31)
    const n32 = document.createElement('button')
    n32.setAttribute('type', "button")
    n32.setAttribute('data-slot', "button")
    n32.setAttribute('data-agent-confirm', "Mark the invoice as paid.")
    n32.addEventListener('click', () => controller.pay())
    const n33 = document.createTextNode('')
    n32.append(n33)
    n28.append(n32)
    n26.append(n28)
    n7.append(n26)
    n0.append(n7)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      attr(n7, 'data-paid', state.paid ? '' : undefined)
      n13.data = text(state.number)
      n16.data = text(state.client)
      if (n17.status !== (state.status)) n17.status = state.status
      if (n17.label !== (state.statusLabel)) n17.label = state.statusLabel
      if (n18.columns !== (state.columns)) n18.columns = state.columns
      if (n18.rows !== (state.rows)) n18.rows = state.rows
      n20list(state.totals)
      if (n27.value !== (state.link)) n27.value = state.link
      if (n31.value !== (state.link)) n31.value = state.link
      n32.toggleAttribute('disabled', Boolean(state.paid))
      n33.data = text(state.paidLabel)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'invoice-card', controller: controller, agent: {'actions':{'pay':'Mark the invoice as paid.'},'confirm':{'pay':'Mark the invoice as paid.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineInvoiceCard(tag = 'us-invoice-card') {
  if (!customElements.get(tag)) customElements.define(tag, InvoiceCardElement)
}
