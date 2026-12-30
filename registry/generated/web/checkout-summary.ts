// Generated from registry/checkout-summary/checkout-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.
// <us-checkout-summary>: set `lines`, `deliveries`, `currency`, `tax` as properties, listen for "place" (the event's detail).
import { createCheckoutSummary, type CheckoutLine, type Delivery } from '@uispace/core/blocks/checkout-summary'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/radio'

export class CheckoutSummaryElement extends HTMLElement {

  #controller = createCheckoutSummary({
    lines: [] as CheckoutLine[],
    deliveries: [] as Delivery[],
    currency: undefined,
    tax: undefined,
    onPlace: (detail) => this.dispatchEvent(new CustomEvent('place', { detail })),
  })
  #unsubscribe?: () => void
  #update?: () => void
  // The element lays out as its root, so a class put on it goes on the root too.
  static observedAttributes = ['class']
  attributeChangedCallback() {
    this.#update?.()
  }

  #lines: CheckoutLine[] = [] as CheckoutLine[]
  get lines(): CheckoutLine[] { return this.#lines }
  set lines(value: CheckoutLine[]) {
    this.#lines = value
    this.#controller.setLines(value)
  }

  #deliveries: Delivery[] = [] as Delivery[]
  get deliveries(): Delivery[] { return this.#deliveries }
  set deliveries(value: Delivery[]) {
    this.#deliveries = value
    this.#controller.setDeliveries(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
  }

  #tax?: number
  get tax(): number | undefined { return this.#tax }
  set tax(value: number | undefined) {
    this.#tax = value
    this.#controller.setTax(value)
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
    n0.setAttribute('data-slot', "checkout-summary")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "checkout-summary-grid")
    const n2 = document.createElement('div')
    n2.setAttribute('data-slot', "checkout-summary-main")
    const n3 = document.createComment('if')
    const n3show = toggle(n3, () => {
      const n4 = document.createElement('div')
      n4.setAttribute('data-slot', "checkout-summary-form")
      const n5 = document.createElement('h2')
      const n6 = document.createTextNode("Delivery")
      n5.append(n6)
      n4.append(n5)
      const n7 = document.createElement('div')
      n7.setAttribute('data-slot', "checkout-summary-address")
      const n8 = document.createElement('b')
      const n9 = document.createTextNode("Ada Lovelace")
      n8.append(n9)
      n7.append(n8)
      const n10 = document.createElement('span')
      const n11 = document.createTextNode("12 Rua da Rosa, 1200-385 Lisbon, Portugal")
      n10.append(n11)
      n7.append(n10)
      const n12 = document.createElement('button')
      n12.setAttribute('type', "button")
      const n13 = document.createTextNode("Change")
      n12.append(n13)
      n7.append(n12)
      n4.append(n7)
      const n14 = document.createElement('ui-radio-group')
      n14.setAttribute('data-part', "checkout-summary-options")
      n14.setAttribute('data-variant', "tiles")
      n14.setAttribute('aria-label', "Delivery speed")
      n14.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.delivery($value) })
      const n15 = document.createComment('each')
      const n15list = keyed(n15, (d: any) => d.id, (d: any) => {
        const n16 = document.createElement('ui-radio')
        const n17 = document.createElement('i')
        n17.setAttribute('aria-hidden', "true")
        n16.append(n17)
        const n18 = document.createElement('span')
        const n19 = document.createElement('b')
        const n20 = document.createTextNode('')
        n19.append(n20)
        n18.append(n19)
        const n21 = document.createElement('small')
        const n22 = document.createTextNode('')
        n21.append(n22)
        n18.append(n21)
        n16.append(n18)
        const n23 = document.createElement('span')
        const n24 = document.createTextNode('')
        n23.append(n24)
        n16.append(n23)
        const update = (next: any) => {
          d = next
          n20.data = text(d.label)
          n22.data = text(d.days)
          n24.data = text(d.money)
          if ('value' in n16) { const n16$value = d.id; queueMicrotask(() => { if ((n16 as any).value !== n16$value) (n16 as any).value = n16$value }) } else attr(n16, 'value', d.id)
          if ('disabled' in n16) { const n16$disabled = state.busy; queueMicrotask(() => { if ((n16 as any).disabled !== n16$disabled) (n16 as any).disabled = n16$disabled }) } else attr(n16, 'disabled', state.busy)
        }
        update(d)
        return { node: n16, update }
      })
      n14.append(n15)
      n4.append(n14)
      const n25 = document.createElement('button')
      n25.setAttribute('type', "button")
      n25.setAttribute('data-slot', "checkout-summary-place")
      n25.setAttribute('data-agent-confirm', "Place the order with the chosen delivery.")
      n25.addEventListener('click', () => controller.place())
      const n26 = document.createTextNode('')
      n25.append(n26)
      n4.append(n25)
      return { nodes: [n4], update: () => {
        n15list(state.deliveries)
        if ('value' in n14) { const n14$value = state.deliveryPick; queueMicrotask(() => { if ((n14 as any).value !== n14$value) (n14 as any).value = n14$value }) } else attr(n14, 'value', state.deliveryPick)
        attr(n25, 'data-busy', state.busy ? '' : undefined)
        n26.data = text(state.button)
      } }
    }, () => {
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "checkout-summary-done")
      n27.setAttribute('role', "status")
      const n28 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      n28.setAttribute('viewBox', "0 0 52 52")
      n28.setAttribute('aria-hidden', "true")
      const n29 = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      n29.setAttribute('cx', "26")
      n29.setAttribute('cy', "26")
      n29.setAttribute('r', "24")
      n28.append(n29)
      const n30 = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      n30.setAttribute('d', "M15 27l7 7 15-16")
      n28.append(n30)
      n27.append(n28)
      const n31 = document.createElement('h2')
      const n32 = document.createTextNode("Order placed")
      n31.append(n32)
      n27.append(n31)
      const n33 = document.createElement('p')
      const n34 = document.createTextNode("Order ")
      n33.append(n34)
      const n35 = document.createElement('b')
      const n36 = document.createTextNode('')
      n35.append(n36)
      n33.append(n35)
      const n37 = document.createTextNode(" arrives ")
      n33.append(n37)
      const n38 = document.createTextNode('')
      n33.append(n38)
      const n39 = document.createTextNode(". A receipt is on its way.")
      n33.append(n39)
      n27.append(n33)
      const n40 = document.createElement('button')
      n40.setAttribute('type', "button")
      n40.setAttribute('data-slot', "button")
      n40.setAttribute('data-variant', "outline")
      n40.setAttribute('data-size', "sm")
      n40.addEventListener('click', () => controller.reset())
      const n41 = document.createTextNode("Back to checkout")
      n40.append(n41)
      n27.append(n40)
      return { nodes: [n27], update: () => {
        n36.data = text(state.order)
        n38.data = text(state.when)
      } }
    })
    n2.append(n3)
    n1.append(n2)
    const n42 = document.createElement('aside')
    n42.setAttribute('data-slot', "checkout-summary-order")
    const n43 = document.createElement('h3')
    const n44 = document.createTextNode("Your order")
    n43.append(n44)
    n42.append(n43)
    const n45 = document.createElement('ul')
    const n46 = document.createComment('each')
    const n46list = keyed(n46, (x: any) => x.id, (x: any) => {
      const n47 = document.createElement('li')
      const n48 = document.createElement('span')
      n48.setAttribute('data-slot', "checkout-summary-thumb")
      n48.setAttribute('aria-hidden', "true")
      const n49 = document.createComment('if')
      const n49show = toggle(n49, () => {
        const n50 = document.createElement('img')
        n50.setAttribute('data-slot', "checkout-summary-image")
        n50.setAttribute('alt', "")
        n50.setAttribute('draggable', "false")
        n50.setAttribute('decoding', "async")
        return { nodes: [n50], update: () => {
          attr(n50, 'src', x.image)
        } }
      }, undefined)
      n48.append(n49)
      const n51 = document.createTextNode('')
      n48.append(n51)
      const n52 = document.createElement('small')
      const n53 = document.createTextNode('')
      n52.append(n53)
      n48.append(n52)
      n47.append(n48)
      const n54 = document.createElement('span')
      const n55 = document.createElement('b')
      const n56 = document.createTextNode('')
      n55.append(n56)
      n54.append(n55)
      const n57 = document.createElement('small')
      const n58 = document.createTextNode('')
      n57.append(n58)
      n54.append(n57)
      n47.append(n54)
      const n59 = document.createElement('span')
      const n60 = document.createTextNode('')
      n59.append(n60)
      n47.append(n59)
      const update = (next: any) => {
        x = next
        n47.style.setProperty('--i', text(x.i))
        n47.style.setProperty('--hue', text(x.hue))
        n49show(Boolean(x.image))
        n51.data = text(x.mark)
        n53.data = text(x.qty)
        n56.data = text(x.name)
        n58.data = text(x.variant)
        n60.data = text(x.money)
      }
      update(x)
      return { node: n47, update }
    })
    n45.append(n46)
    n42.append(n45)
    const n61 = document.createElement('dl')
    const n62 = document.createElement('div')
    const n63 = document.createElement('dt')
    const n64 = document.createTextNode("Subtotal")
    n63.append(n64)
    n62.append(n63)
    const n65 = document.createElement('dd')
    const n66 = document.createTextNode('')
    n65.append(n66)
    n62.append(n65)
    n61.append(n62)
    const n67 = document.createElement('div')
    const n68 = document.createElement('dt')
    const n69 = document.createTextNode("Delivery")
    n68.append(n69)
    n67.append(n68)
    const n70 = document.createElement('dd')
    n70.setAttribute('data-slot', "checkout-summary-tick")
    const n71 = document.createTextNode('')
    n70.append(n71)
    n67.append(n70)
    n61.append(n67)
    const n72 = document.createElement('div')
    const n73 = document.createElement('dt')
    const n74 = document.createTextNode("Tax")
    n73.append(n74)
    n72.append(n73)
    const n75 = document.createElement('dd')
    const n76 = document.createTextNode('')
    n75.append(n76)
    n72.append(n75)
    n61.append(n72)
    const n77 = document.createElement('div')
    n77.setAttribute('data-slot', "checkout-summary-total")
    const n78 = document.createElement('dt')
    const n79 = document.createTextNode("Total")
    n78.append(n79)
    n77.append(n78)
    const n80 = document.createElement('dd')
    n80.setAttribute('aria-live', "polite")
    const n81 = document.createTextNode('')
    n80.append(n81)
    n77.append(n80)
    n61.append(n77)
    n42.append(n61)
    n1.append(n42)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      attr(n1, 'data-done', state.done ? '' : undefined)
      n3show(Boolean(!state.done))
      n46list(state.lines)
      n66.data = text(state.sub)
      n71.data = text(state.ship)
      n76.data = text(state.tax)
      n81.data = text(state.total)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'checkout-summary', controller: controller, agent: {'actions':{'delivery':'Choose a delivery option: pass its id.','place':'Place the order with the chosen delivery.','reset':'Start the checkout again.'},'confirm':{'place':'Place the order with the chosen delivery.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineCheckoutSummary(tag = 'us-checkout-summary') {
  if (!customElements.get(tag)) customElements.define(tag, CheckoutSummaryElement)
}
