// Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.
// <us-order-summary>: set `lines`, `currency`, `freeOver`, `shipping`, `codes` as properties, listen for "checkout" (the event's detail).
import { createOrderSummary, type OrderLine } from '@uispace/core/order-summary'
import { attr, keyed, text, toggle } from '@uispace/web/render'

export class OrderSummaryElement extends HTMLElement {

  #controller = createOrderSummary({
    lines: [] as OrderLine[],
    currency: undefined,
    freeOver: undefined,
    shipping: undefined,
    codes: undefined,
    onCheckout: (detail) => this.dispatchEvent(new CustomEvent('checkout', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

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
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "order-summary")
    n0.setAttribute('data-us', "")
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
      const n10 = document.createComment('if')
      const n10show = toggle(n10, () => {
        const n11 = document.createElement('img')
        n11.setAttribute('data-slot', "order-summary-image")
        n11.setAttribute('alt', "")
        n11.setAttribute('draggable', "false")
        n11.setAttribute('decoding', "async")
        return { nodes: [n11], update: () => {
          attr(n11, 'src', x.image)
        } }
      }, undefined)
      n9.append(n10)
      const n12 = document.createTextNode('')
      n9.append(n12)
      n8.append(n9)
      const n13 = document.createElement('span')
      n13.setAttribute('data-slot', "order-summary-what")
      const n14 = document.createElement('b')
      const n15 = document.createTextNode('')
      n14.append(n15)
      n13.append(n14)
      const n16 = document.createElement('small')
      const n17 = document.createTextNode('')
      n16.append(n17)
      n13.append(n16)
      n8.append(n13)
      const n18 = document.createElement('span')
      n18.setAttribute('data-slot', "order-summary-qty")
      n18.setAttribute('role', "group")
      const n19 = document.createElement('button')
      n19.setAttribute('type', "button")
      n19.setAttribute('aria-label', "Fewer")
      n19.addEventListener('click', () => controller.dec(x.id))
      const n20 = document.createTextNode("−")
      n19.append(n20)
      n18.append(n19)
      const n21 = document.createElement('output')
      n21.setAttribute('aria-live', "polite")
      const n22 = document.createTextNode('')
      n21.append(n22)
      n18.append(n21)
      const n23 = document.createElement('button')
      n23.setAttribute('type', "button")
      n23.setAttribute('aria-label', "More")
      n23.addEventListener('click', () => controller.inc(x.id))
      const n24 = document.createTextNode("+")
      n23.append(n24)
      n18.append(n23)
      n8.append(n18)
      const n25 = document.createElement('b')
      n25.setAttribute('data-slot', "order-summary-price")
      const n26 = document.createTextNode('')
      n25.append(n26)
      n8.append(n25)
      const n27 = document.createElement('button')
      n27.setAttribute('type', "button")
      n27.setAttribute('data-slot', "order-summary-remove")
      n27.addEventListener('click', () => controller.remove(x.id))
      const n28 = document.createTextNode("×")
      n27.append(n28)
      n8.append(n27)
      const update = (next: any) => {
        x = next
        n8.style.setProperty('--hue', text(x.hue))
        n8.style.setProperty('--i', text(x.i))
        n10show(Boolean(x.image))
        n12.data = text(x.initial)
        n15.data = text(x.name)
        n17.data = text(x.variant)
        attr(n18, 'aria-label', 'Quantity of ' + x.name)
        n19.toggleAttribute('disabled', Boolean(x.one))
        n22.data = text(x.qty)
        n26.data = text(x.total)
        attr(n27, 'aria-label', 'Remove ' + x.name)
      }
      update(x)
      return { node: n8, update }
    })
    n6.append(n7)
    n0.append(n6)
    const n29 = document.createComment('if')
    const n29show = toggle(n29, () => {
      const n30 = document.createElement('p')
      n30.setAttribute('data-slot', "order-summary-empty")
      const n31 = document.createTextNode("Your bag is empty.")
      n30.append(n31)
      return { nodes: [n30], update: () => {
      } }
    }, undefined)
    n0.append(n29)
    const n32 = document.createComment('if')
    const n32show = toggle(n32, () => {
      const n33 = document.createElement('div')
      n33.setAttribute('data-slot', "order-summary-free")
      const n34 = document.createElement('small')
      const n35 = document.createTextNode('')
      n34.append(n35)
      n33.append(n34)
      const n36 = document.createElement('span')
      n36.setAttribute('aria-hidden', "true")
      n33.append(n36)
      return { nodes: [n33], update: () => {
        n33.style.setProperty('--pct', text(state.freePct))
        n35.data = text(state.nudge)
      } }
    }, undefined)
    n0.append(n32)
    const n37 = document.createElement('div')
    n37.setAttribute('data-slot', "order-summary-promo")
    const n38 = document.createElement('input')
    n38.setAttribute('data-slot', "order-summary-code")
    n38.setAttribute('placeholder', "Promo code")
    n38.setAttribute('aria-label', "Promo code")
    n38.setAttribute('autocomplete', "off")
    n37.append(n38)
    const n39 = document.createElement('button')
    n39.setAttribute('type', "button")
    n39.setAttribute('data-slot', "button")
    n39.setAttribute('data-variant', "outline")
    n39.addEventListener('click', () => controller.apply())
    const n40 = document.createTextNode("Apply")
    n39.append(n40)
    n37.append(n39)
    n0.append(n37)
    const n41 = document.createElement('dl')
    n41.setAttribute('data-slot', "order-summary-totals")
    const n42 = document.createElement('div')
    const n43 = document.createElement('dt')
    const n44 = document.createTextNode("Subtotal")
    n43.append(n44)
    n42.append(n43)
    const n45 = document.createElement('dd')
    const n46 = document.createTextNode('')
    n45.append(n46)
    n42.append(n45)
    n41.append(n42)
    const n47 = document.createComment('if')
    const n47show = toggle(n47, () => {
      const n48 = document.createElement('div')
      n48.setAttribute('data-slot', "order-summary-discount")
      const n49 = document.createElement('dt')
      const n50 = document.createTextNode("Code ")
      n49.append(n50)
      const n51 = document.createTextNode('')
      n49.append(n51)
      const n52 = document.createTextNode(" ")
      n49.append(n52)
      const n53 = document.createElement('button')
      n53.setAttribute('type', "button")
      n53.setAttribute('aria-label', "Remove code")
      n53.addEventListener('click', () => controller.clearCode())
      const n54 = document.createTextNode("×")
      n53.append(n54)
      n49.append(n53)
      n48.append(n49)
      const n55 = document.createElement('dd')
      const n56 = document.createTextNode('')
      n55.append(n56)
      n48.append(n55)
      return { nodes: [n48], update: () => {
        n51.data = text(state.code)
        n56.data = text(state.discount)
      } }
    }, undefined)
    n41.append(n47)
    const n57 = document.createElement('div')
    const n58 = document.createElement('dt')
    const n59 = document.createTextNode("Shipping")
    n58.append(n59)
    n57.append(n58)
    const n60 = document.createElement('dd')
    const n61 = document.createTextNode('')
    n60.append(n61)
    n57.append(n60)
    n41.append(n57)
    const n62 = document.createElement('div')
    n62.setAttribute('data-slot', "order-summary-total")
    const n63 = document.createElement('dt')
    const n64 = document.createTextNode("Total")
    n63.append(n64)
    n62.append(n63)
    const n65 = document.createElement('dd')
    n65.setAttribute('aria-live', "polite")
    const n66 = document.createTextNode('')
    n65.append(n66)
    n62.append(n65)
    n41.append(n62)
    n0.append(n41)
    const n67 = document.createElement('button')
    n67.setAttribute('type', "button")
    n67.setAttribute('data-slot', "button")
    n67.setAttribute('data-variant', "solid")
    n67.setAttribute('data-size', "lg")
    n67.setAttribute('data-agent-confirm', "Check out with the order as it is.")
    n67.addEventListener('click', () => controller.checkout())
    const n68 = document.createTextNode("Check out")
    n67.append(n68)
    n0.append(n67)
    const update = () => {
      state = controller.getState()
      attr(n0, 'class', (this.className || undefined))
      n5.data = text(state.count)
      n7list(state.lines)
      n29show(Boolean(state.empty))
      n32show(Boolean(state.nudge))
      attr(n37, 'data-bad', state.bad ? '' : undefined)
      n46.data = text(state.subtotal)
      n47show(Boolean(state.hasDiscount))
      n61.data = text(state.shipping)
      n66.data = text(state.total)
      n67.toggleAttribute('disabled', Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'order-summary', controller: controller, agent: {'actions':{'inc':'Add one of a line: pass its id.','dec':'Take one off a line: pass its id.','remove':'Remove a line from the order: pass its id.','type':'Write a promo code in the field: pass the code.','apply':'Apply the promo code in the field.','clearCode':'Take the promo code off.','checkout':'Check out with the order as it is.'},'confirm':{'checkout':'Check out with the order as it is.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOrderSummary(tag = 'us-order-summary') {
  if (!customElements.get(tag)) customElements.define(tag, OrderSummaryElement)
}
