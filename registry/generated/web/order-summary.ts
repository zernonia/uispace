// Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.
// <uv-order-summary>: set `lines`, `currency`, `freeOver`, `shipping`, `codes` as properties, listen for "checkout" (the event's detail).
import { createOrderSummary, type OrderLine } from '@uiverse/core/order-summary'
import { attr, keyed, slotted, text, toggle } from '@uiverse/web/render'

export class OrderSummaryElement extends HTMLElement {

  #given?: Node[]
  #controller = createOrderSummary({
    lines: [] as OrderLine[],
    currency: undefined,
    freeOver: undefined,
    shipping: undefined,
    codes: undefined,
    onCheckout: (detail) => this.dispatchEvent(new CustomEvent('checkout', { detail })),
  })
  #unsubscribe?: () => void

  #lines: OrderLine[] = [] as OrderLine[]
  get lines(): OrderLine[] { return this.#lines }
  set lines(value: OrderLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #freeOver?: number
  get freeOver(): number | undefined { return this.#freeOver }
  set freeOver(value: number | undefined) {
    this.#freeOver = value
    this.#controller.setFreeOver(value)
  }

  #shipping?: number
  get shipping(): number | undefined { return this.#shipping }
  set shipping(value: number | undefined) {
    this.#shipping = value
    this.#controller.setShipping(value)
  }

  #codes?: Record<string, number>
  get codes(): Record<string, number> | undefined { return this.#codes }
  set codes(value: Record<string, number> | undefined) {
    this.#codes = value
    this.#controller.setCodes(value)
  }

  connectedCallback() {
    if (this.#unsubscribe) return

    const controller = this.#controller
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "order-summary")
    root = n0
    const n1 = document.createElement('header')
    n1.setAttribute('data-slot', "order-summary-head")
    const n2 = document.createElement('h3')
    const n3 = document.createTextNode("Your order")
    n2.append(n3)
    n1.append(n2)
    const n4 = document.createElement('small')
    const n5 = document.createTextNode('')
    n4.append(n5)
    n1.append(n4)
    n0.append(n1)
    const n6 = document.createElement('ul')
    n6.setAttribute('data-slot', "order-summary-lines")
    const n7 = document.createComment('each')
    const n7list = keyed(n7, (x: any) => x.id, (x: any) => {
      const n8 = document.createElement('li')
      n8.setAttribute('data-slot', "order-summary-line")
      const n9 = document.createElement('span')
      n9.setAttribute('data-slot', "order-summary-thumb")
      n9.setAttribute('aria-hidden', "true")
      const n10 = document.createTextNode('')
      n9.append(n10)
      n8.append(n9)
      const n11 = document.createElement('span')
      n11.setAttribute('data-slot', "order-summary-what")
      const n12 = document.createElement('b')
      const n13 = document.createTextNode('')
      n12.append(n13)
      n11.append(n12)
      const n14 = document.createElement('small')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n11.append(n14)
      n8.append(n11)
      const n16 = document.createElement('span')
      n16.setAttribute('data-slot', "order-summary-qty")
      n16.setAttribute('role', "group")
      const n17 = document.createElement('button')
      n17.setAttribute('type', "button")
      n17.setAttribute('aria-label', "Fewer")
      n17.addEventListener('click', () => controller.dec(x.id))
      const n18 = document.createTextNode("−")
      n17.append(n18)
      n16.append(n17)
      const n19 = document.createElement('output')
      n19.setAttribute('aria-live', "polite")
      const n20 = document.createTextNode('')
      n19.append(n20)
      n16.append(n19)
      const n21 = document.createElement('button')
      n21.setAttribute('type', "button")
      n21.setAttribute('aria-label', "More")
      n21.addEventListener('click', () => controller.inc(x.id))
      const n22 = document.createTextNode("+")
      n21.append(n22)
      n16.append(n21)
      n8.append(n16)
      const n23 = document.createElement('b')
      n23.setAttribute('data-slot', "order-summary-price")
      const n24 = document.createTextNode('')
      n23.append(n24)
      n8.append(n23)
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.setAttribute('data-slot', "order-summary-remove")
      n25.addEventListener('click', () => controller.remove(x.id))
      const n26 = document.createTextNode("×")
      n25.append(n26)
      n8.append(n25)
      const update = (next: any) => {
        x = next
        n8.style.setProperty('--hue', text(x.hue))
        n8.style.setProperty('--i', text(x.i))
        n10.data = text(x.initial)
        n13.data = text(x.name)
        n15.data = text(x.variant)
        attr(n16, 'aria-label', 'Quantity of ' + x.name)
        n17.toggleAttribute('disabled', Boolean(x.one))
        n20.data = text(x.qty)
        n24.data = text(x.total)
        attr(n25, 'aria-label', 'Remove ' + x.name)
      }
      update(x)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n27 = document.createComment('if')
    const n27show = toggle(n27, () => {
      const n28 = document.createElement('p')
      n28.setAttribute('data-slot', "order-summary-empty")
      const n29 = document.createTextNode("Your bag is empty.")
      n28.append(n29)
      return { nodes: [n28], update: () => {
      } }
    }, undefined)
    n0.append(n27)
    const n30 = document.createComment('if')
    const n30show = toggle(n30, () => {
      const n31 = document.createElement('div')
      n31.setAttribute('data-slot', "order-summary-free")
      const n32 = document.createElement('small')
      const n33 = document.createTextNode('')
      n32.append(n33)
      n31.append(n32)
      const n34 = document.createElement('span')
      n34.setAttribute('aria-hidden', "true")
      n31.append(n34)
      return { nodes: [n31], update: () => {
        n31.style.setProperty('--pct', text(state.freePct))
        n33.data = text(state.nudge)
      } }
    }, undefined)
    n0.append(n30)
    const n35 = document.createElement('div')
    n35.setAttribute('data-slot', "order-summary-promo")
    const n36 = document.createElement('input')
    n36.setAttribute('data-slot', "order-summary-code")
    n36.setAttribute('placeholder', "Promo code")
    n36.setAttribute('aria-label', "Promo code")
    n36.setAttribute('autocomplete', "off")
    n35.append(n36)
    const n37 = document.createElement('button')
    n37.setAttribute('type', "button")
    n37.setAttribute('data-slot', "button")
    n37.setAttribute('data-variant', "outline")
    n37.addEventListener('click', () => controller.apply())
    const n38 = document.createTextNode("Apply")
    n37.append(n38)
    n35.append(n37)
    n0.append(n35)
    const n39 = document.createElement('dl')
    n39.setAttribute('data-slot', "order-summary-totals")
    const n40 = document.createElement('div')
    const n41 = document.createElement('dt')
    const n42 = document.createTextNode("Subtotal")
    n41.append(n42)
    n40.append(n41)
    const n43 = document.createElement('dd')
    const n44 = document.createTextNode('')
    n43.append(n44)
    n40.append(n43)
    n39.append(n40)
    const n45 = document.createComment('if')
    const n45show = toggle(n45, () => {
      const n46 = document.createElement('div')
      n46.setAttribute('data-slot', "order-summary-discount")
      const n47 = document.createElement('dt')
      const n48 = document.createTextNode("Code ")
      n47.append(n48)
      const n49 = document.createTextNode('')
      n47.append(n49)
      const n50 = document.createTextNode(" ")
      n47.append(n50)
      const n51 = document.createElement('button')
      n51.setAttribute('type', "button")
      n51.setAttribute('aria-label', "Remove code")
      n51.addEventListener('click', () => controller.clearCode())
      const n52 = document.createTextNode("×")
      n51.append(n52)
      n47.append(n51)
      n46.append(n47)
      const n53 = document.createElement('dd')
      const n54 = document.createTextNode('')
      n53.append(n54)
      n46.append(n53)
      return { nodes: [n46], update: () => {
        n49.data = text(state.code)
        n54.data = text(state.discount)
      } }
    }, undefined)
    n39.append(n45)
    const n55 = document.createElement('div')
    const n56 = document.createElement('dt')
    const n57 = document.createTextNode("Shipping")
    n56.append(n57)
    n55.append(n56)
    const n58 = document.createElement('dd')
    const n59 = document.createTextNode('')
    n58.append(n59)
    n55.append(n58)
    n39.append(n55)
    const n60 = document.createElement('div')
    n60.setAttribute('data-slot', "order-summary-total")
    const n61 = document.createElement('dt')
    const n62 = document.createTextNode("Total")
    n61.append(n62)
    n60.append(n61)
    const n63 = document.createElement('dd')
    n63.setAttribute('aria-live', "polite")
    const n64 = document.createTextNode('')
    n63.append(n64)
    n60.append(n63)
    n39.append(n60)
    n0.append(n39)
    const n65 = document.createElement('button')
    n65.setAttribute('type', "button")
    n65.setAttribute('data-slot', "button")
    n65.setAttribute('data-variant', "solid")
    n65.setAttribute('data-size', "lg")
    n65.addEventListener('click', () => controller.checkout())
    const n66 = document.createTextNode("Check out")
    n65.append(n66)
    n0.append(n65)
    const update = () => {
      state = controller.getState()
      n5.data = text(state.count)
      n7list(state.lines)
      n27show(Boolean(state.empty))
      n30show(Boolean(state.nudge))
      attr(n35, 'data-bad', state.bad ? '' : undefined)
      n44.data = text(state.subtotal)
      n45show(Boolean(state.hasDiscount))
      n59.data = text(state.shipping)
      n64.data = text(state.total)
      n65.toggleAttribute('disabled', Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineOrderSummary(tag = 'uv-order-summary') {
  if (!customElements.get(tag)) customElements.define(tag, OrderSummaryElement)
}
