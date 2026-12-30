// Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
// Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.
// <us-dashboard-orders>: set `heading`, `orders`, `currency` as properties, listen for "refund" (the event's detail).
import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import '@ui-sdk/web/tabs'

export class DashboardOrdersElement extends HTMLElement {

  #controller = createDashboardOrders({
    heading: undefined,
    orders: [] as Order[],
    currency: undefined,
    onRefund: (detail) => this.dispatchEvent(new CustomEvent('refund', { detail })),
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

  #orders: Order[] = [] as Order[]
  get orders(): Order[] { return this.#orders }
  set orders(value: Order[]) {
    this.#orders = value
    this.#controller.setOrders(value)
  }

  #currency?: string
  get currency(): string | undefined { return this.#currency }
  set currency(value: string | undefined) {
    this.#currency = value
    this.#controller.setCurrency(value)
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
    n0.setAttribute('data-slot', "dashboard-orders")
    n0.setAttribute('data-block', "")
    n0.setAttribute('data-us', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dashboard-orders-card")
    const n2 = document.createElement('header')
    n2.setAttribute('data-slot', "dashboard-orders-head")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('ui-tabs')
    n5.setAttribute('data-part', "dashboard-orders-root")
    n5.addEventListener('valuechange', (ev: Event) => { const $value = (ev as CustomEvent).detail?.value; controller.status($value) })
    const n6 = document.createElement('ui-tabs-list')
    n6.setAttribute('data-part', "dashboard-orders-tabs")
    n6.setAttribute('aria-label', "Status")
    const n7 = document.createElement('ui-tabs-indicator')
    n6.append(n7)
    const n8 = document.createComment('each')
    const n8list = keyed(n8, (t: any) => t.id, (t: any) => {
      const n9 = document.createElement('ui-tabs-tab')
      const n9w = document.createElement('button')
      n9.append(n9w)
      const n10 = document.createTextNode('')
      n9w.append(n10)
      const n11 = document.createElement('small')
      const n12 = document.createTextNode('')
      n11.append(n12)
      n9w.append(n11)
      const update = (next: any) => {
        t = next
        n10.data = text(t.label)
        n12.data = text(t.n)
        if ('value' in n9) { const n9$value = t.id; queueMicrotask(() => { if ((n9 as any).value !== n9$value) (n9 as any).value = n9$value }) } else attr(n9, 'value', t.id)
      }
      update(t)
      return { node: n9, update }
    })
    n6.append(n8)
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n13 = document.createElement('div')
    n13.setAttribute('data-slot', "dashboard-orders-table")
    n13.setAttribute('role', "table")
    n13.setAttribute('aria-label', "Orders")
    const n14 = document.createElement('div')
    n14.setAttribute('data-slot', "dashboard-orders-row")
    n14.setAttribute('data-head', "")
    n14.setAttribute('role', "row")
    const n15 = document.createElement('span')
    n15.setAttribute('role', "columnheader")
    const n16 = document.createTextNode("Order")
    n15.append(n16)
    n14.append(n15)
    const n17 = document.createElement('span')
    n17.setAttribute('role', "columnheader")
    const n18 = document.createTextNode("Customer")
    n17.append(n18)
    n14.append(n17)
    const n19 = document.createElement('span')
    n19.setAttribute('role', "columnheader")
    const n20 = document.createTextNode("Status")
    n19.append(n20)
    n14.append(n19)
    const n21 = document.createElement('span')
    n21.setAttribute('role', "columnheader")
    const n22 = document.createElement('button')
    n22.setAttribute('type', "button")
    n22.setAttribute('data-slot', "dashboard-orders-sort")
    n22.addEventListener('click', () => controller.sort('date'))
    const n23 = document.createTextNode("Date")
    n22.append(n23)
    n21.append(n22)
    n14.append(n21)
    const n24 = document.createElement('span')
    n24.setAttribute('role', "columnheader")
    const n25 = document.createElement('button')
    n25.setAttribute('type', "button")
    n25.setAttribute('data-slot', "dashboard-orders-sort")
    n25.addEventListener('click', () => controller.sort('total'))
    const n26 = document.createTextNode("Total")
    n25.append(n26)
    n24.append(n25)
    n14.append(n24)
    n13.append(n14)
    const n27 = document.createComment('each')
    const n27list = keyed(n27, (o: any) => o.id, (o: any) => {
      const n28 = document.createElement('div')
      n28.setAttribute('data-slot', "dashboard-orders-group")
      n28.setAttribute('role', "rowgroup")
      const n29 = document.createElement('div')
      n29.setAttribute('data-slot', "dashboard-orders-row")
      n29.setAttribute('role', "row")
      const n30 = document.createElement('span')
      n30.setAttribute('role', "cell")
      const n31 = document.createElement('button')
      n31.setAttribute('type', "button")
      n31.setAttribute('data-slot', "dashboard-orders-id")
      n31.addEventListener('click', () => controller.toggle(o.id))
      const n32 = document.createTextNode("#")
      n31.append(n32)
      const n33 = document.createTextNode('')
      n31.append(n33)
      n30.append(n31)
      n29.append(n30)
      const n34 = document.createElement('span')
      n34.setAttribute('role', "cell")
      n34.setAttribute('data-slot', "dashboard-orders-who")
      const n35 = document.createElement('i')
      n35.setAttribute('aria-hidden', "true")
      const n36 = document.createTextNode('')
      n35.append(n36)
      n34.append(n35)
      const n37 = document.createElement('span')
      const n38 = document.createElement('b')
      const n39 = document.createTextNode('')
      n38.append(n39)
      n37.append(n38)
      const n40 = document.createElement('small')
      const n41 = document.createTextNode('')
      n40.append(n41)
      n37.append(n40)
      n34.append(n37)
      n29.append(n34)
      const n42 = document.createElement('span')
      n42.setAttribute('role', "cell")
      const n43 = document.createElement('span')
      n43.setAttribute('data-slot', "dashboard-orders-status")
      const n44 = document.createTextNode('')
      n43.append(n44)
      n42.append(n43)
      n29.append(n42)
      const n45 = document.createElement('span')
      n45.setAttribute('role', "cell")
      n45.setAttribute('data-slot', "dashboard-orders-date")
      const n46 = document.createTextNode('')
      n45.append(n46)
      n29.append(n45)
      const n47 = document.createElement('span')
      n47.setAttribute('role', "cell")
      n47.setAttribute('data-slot', "dashboard-orders-total")
      const n48 = document.createTextNode('')
      n47.append(n48)
      n29.append(n47)
      n28.append(n29)
      const n49 = document.createComment('if')
      const n49show = toggle(n49, () => {
        const n50 = document.createElement('div')
        n50.setAttribute('data-slot', "dashboard-orders-detail")
        n50.setAttribute('role', "row")
        const n51 = document.createElement('div')
        n51.setAttribute('role', "cell")
        const n52 = document.createElement('small')
        const n53 = document.createTextNode('')
        n52.append(n53)
        n51.append(n52)
        const n54 = document.createElement('ul')
        const n55 = document.createComment('each')
        const n55list = keyed(n55, (it: any) => it.id, (it: any) => {
          const n56 = document.createElement('li')
          const n57 = document.createTextNode('')
          n56.append(n57)
          const update = (next: any) => {
            it = next
            n57.data = text(it.t)
          }
          update(it)
          return { node: n56, update }
        })
        n54.append(n55)
        n51.append(n54)
        const n58 = document.createComment('if')
        const n58show = toggle(n58, () => {
          const n59 = document.createElement('button')
          n59.setAttribute('type', "button")
          n59.setAttribute('data-slot', "button")
          n59.setAttribute('data-variant', "outline")
          n59.setAttribute('data-size', "sm")
          n59.setAttribute('data-agent-confirm', "Refund an order.")
          n59.addEventListener('click', () => controller.refund(o.id))
          const n60 = document.createTextNode("Refund")
          n59.append(n60)
          return { nodes: [n59], update: () => {
          } }
        }, undefined)
        n51.append(n58)
        n50.append(n51)
        return { nodes: [n50], update: () => {
          n53.data = text(o.count)
          n55list(o.list)
          n58show(Boolean(o.canRefund))
        } }
      }, undefined)
      n28.append(n49)
      const update = (next: any) => {
        o = next
        attr(n28, 'data-open', o.open ? '' : undefined)
        n28.style.setProperty('--i', text(o.i))
        attr(n31, 'aria-expanded', o.open ? 'true' : 'false')
        n33.data = text(o.id)
        n36.data = text(o.initials)
        n39.data = text(o.customer)
        n41.data = text(o.email)
        attr(n43, 'data-status', o.status)
        n44.data = text(o.word)
        n46.data = text(o.date)
        n48.data = text(o.money)
        n49show(Boolean(o.open))
      }
      update(o)
      return { node: n28, update }
    })
    n13.append(n27)
    const n61 = document.createComment('if')
    const n61show = toggle(n61, () => {
      const n62 = document.createElement('p')
      n62.setAttribute('data-slot', "dashboard-orders-empty")
      const n63 = document.createTextNode("No orders with this status.")
      n62.append(n63)
      return { nodes: [n62], update: () => {
      } }
    }, undefined)
    n13.append(n61)
    n1.append(n13)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n4.data = text(state.heading)
      n8list(state.tabs)
      if ('value' in n5) { const n5$value = state.statusPick; queueMicrotask(() => { if ((n5 as any).value !== n5$value) (n5 as any).value = n5$value }) } else attr(n5, 'value', state.statusPick)
      attr(n21, 'aria-sort', state.sortDate)
      attr(n24, 'aria-sort', state.sortTotal)
      n27list(state.rows)
      n61show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-orders', controller: controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardOrders(tag = 'us-dashboard-orders') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardOrdersElement)
}
