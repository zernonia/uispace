// Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
// Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.
// <us-dashboard-orders>: set `heading`, `orders`, `currency` as properties, listen for "refund" (the event's detail).
import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'
import { attr, keyed, slotted, text, toggle } from '@uispace/web/render'

export class DashboardOrdersElement extends HTMLElement {

  #given?: Node[]
  #controller = createDashboardOrders({
    heading: undefined,
    orders: [] as Order[],
    currency: undefined,
    onRefund: (detail) => this.dispatchEvent(new CustomEvent('refund', { detail })),
  })
  #unsubscribe?: () => void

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
    // Children the page put inside the element fill its slots.
    const given = (this.#given ??= [...this.childNodes])
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "dashboard-orders")
    n0.setAttribute('data-block', "")
    root = n0
    const n1 = document.createElement('div')
    n1.setAttribute('data-slot', "dashboard-orders-card")
    const n2 = document.createElement('header')
    n2.setAttribute('data-slot', "dashboard-orders-head")
    const n3 = document.createElement('h2')
    const n4 = document.createTextNode('')
    n3.append(n4)
    n2.append(n3)
    const n5 = document.createElement('div')
    n5.setAttribute('data-slot', "dashboard-orders-tabs")
    n5.setAttribute('role', "tablist")
    n5.setAttribute('aria-label', "Status")
    const n6 = document.createComment('each')
    const n6list = keyed(n6, (t: any) => t.id, (t: any) => {
      const n7 = document.createElement('button')
      n7.setAttribute('type', "button")
      n7.setAttribute('role', "tab")
      n7.addEventListener('click', () => controller.status(t.id))
      const n8 = document.createTextNode('')
      n7.append(n8)
      const n9 = document.createElement('small')
      const n10 = document.createTextNode('')
      n9.append(n10)
      n7.append(n9)
      const update = (next: any) => {
        t = next
        attr(n7, 'aria-selected', t.on ? 'true' : 'false')
        n8.data = text(t.label)
        n10.data = text(t.n)
      }
      update(t)
      return { node: n7, update }
    })
    n5.append(n6)
    n2.append(n5)
    n1.append(n2)
    const n11 = document.createElement('div')
    n11.setAttribute('data-slot', "dashboard-orders-table")
    n11.setAttribute('role', "table")
    n11.setAttribute('aria-label', "Orders")
    const n12 = document.createElement('div')
    n12.setAttribute('data-slot', "dashboard-orders-row")
    n12.setAttribute('data-head', "")
    n12.setAttribute('role', "row")
    const n13 = document.createElement('span')
    n13.setAttribute('role', "columnheader")
    const n14 = document.createTextNode("Order")
    n13.append(n14)
    n12.append(n13)
    const n15 = document.createElement('span')
    n15.setAttribute('role', "columnheader")
    const n16 = document.createTextNode("Customer")
    n15.append(n16)
    n12.append(n15)
    const n17 = document.createElement('span')
    n17.setAttribute('role', "columnheader")
    const n18 = document.createTextNode("Status")
    n17.append(n18)
    n12.append(n17)
    const n19 = document.createElement('span')
    n19.setAttribute('role', "columnheader")
    const n20 = document.createElement('button')
    n20.setAttribute('type', "button")
    n20.setAttribute('data-slot', "dashboard-orders-sort")
    n20.addEventListener('click', () => controller.sort('date'))
    const n21 = document.createTextNode("Date")
    n20.append(n21)
    n19.append(n20)
    n12.append(n19)
    const n22 = document.createElement('span')
    n22.setAttribute('role', "columnheader")
    const n23 = document.createElement('button')
    n23.setAttribute('type', "button")
    n23.setAttribute('data-slot', "dashboard-orders-sort")
    n23.addEventListener('click', () => controller.sort('total'))
    const n24 = document.createTextNode("Total")
    n23.append(n24)
    n22.append(n23)
    n12.append(n22)
    n11.append(n12)
    const n25 = document.createComment('each')
    const n25list = keyed(n25, (o: any) => o.id, (o: any) => {
      const n26 = document.createElement('div')
      n26.setAttribute('data-slot', "dashboard-orders-group")
      n26.setAttribute('role', "rowgroup")
      const n27 = document.createElement('div')
      n27.setAttribute('data-slot', "dashboard-orders-row")
      n27.setAttribute('role', "row")
      const n28 = document.createElement('span')
      n28.setAttribute('role', "cell")
      const n29 = document.createElement('button')
      n29.setAttribute('type', "button")
      n29.setAttribute('data-slot', "dashboard-orders-id")
      n29.addEventListener('click', () => controller.toggle(o.id))
      const n30 = document.createTextNode("#")
      n29.append(n30)
      const n31 = document.createTextNode('')
      n29.append(n31)
      n28.append(n29)
      n27.append(n28)
      const n32 = document.createElement('span')
      n32.setAttribute('role', "cell")
      n32.setAttribute('data-slot', "dashboard-orders-who")
      const n33 = document.createElement('i')
      n33.setAttribute('aria-hidden', "true")
      const n34 = document.createTextNode('')
      n33.append(n34)
      n32.append(n33)
      const n35 = document.createElement('span')
      const n36 = document.createElement('b')
      const n37 = document.createTextNode('')
      n36.append(n37)
      n35.append(n36)
      const n38 = document.createElement('small')
      const n39 = document.createTextNode('')
      n38.append(n39)
      n35.append(n38)
      n32.append(n35)
      n27.append(n32)
      const n40 = document.createElement('span')
      n40.setAttribute('role', "cell")
      const n41 = document.createElement('span')
      n41.setAttribute('data-slot', "dashboard-orders-status")
      const n42 = document.createTextNode('')
      n41.append(n42)
      n40.append(n41)
      n27.append(n40)
      const n43 = document.createElement('span')
      n43.setAttribute('role', "cell")
      n43.setAttribute('data-slot', "dashboard-orders-date")
      const n44 = document.createTextNode('')
      n43.append(n44)
      n27.append(n43)
      const n45 = document.createElement('span')
      n45.setAttribute('role', "cell")
      n45.setAttribute('data-slot', "dashboard-orders-total")
      const n46 = document.createTextNode('')
      n45.append(n46)
      n27.append(n45)
      n26.append(n27)
      const n47 = document.createComment('if')
      const n47show = toggle(n47, () => {
        const n48 = document.createElement('div')
        n48.setAttribute('data-slot', "dashboard-orders-detail")
        n48.setAttribute('role', "row")
        const n49 = document.createElement('div')
        n49.setAttribute('role', "cell")
        const n50 = document.createElement('small')
        const n51 = document.createTextNode('')
        n50.append(n51)
        n49.append(n50)
        const n52 = document.createElement('ul')
        const n53 = document.createComment('each')
        const n53list = keyed(n53, (it: any) => it.id, (it: any) => {
          const n54 = document.createElement('li')
          const n55 = document.createTextNode('')
          n54.append(n55)
          const update = (next: any) => {
            it = next
            n55.data = text(it.t)
          }
          update(it)
          return { node: n54, update }
        })
        n52.append(n53)
        n49.append(n52)
        const n56 = document.createComment('if')
        const n56show = toggle(n56, () => {
          const n57 = document.createElement('button')
          n57.setAttribute('type', "button")
          n57.setAttribute('data-slot', "button")
          n57.setAttribute('data-variant', "outline")
          n57.setAttribute('data-size', "sm")
          n57.addEventListener('click', () => controller.refund(o.id))
          const n58 = document.createTextNode("Refund")
          n57.append(n58)
          return { nodes: [n57], update: () => {
          } }
        }, undefined)
        n49.append(n56)
        n48.append(n49)
        return { nodes: [n48], update: () => {
          n51.data = text(o.count)
          n53list(o.list)
          n56show(Boolean(o.canRefund))
        } }
      }, undefined)
      n26.append(n47)
      const update = (next: any) => {
        o = next
        attr(n26, 'data-open', o.open ? '' : undefined)
        n26.style.setProperty('--i', text(o.i))
        attr(n29, 'aria-expanded', o.open ? 'true' : 'false')
        n31.data = text(o.id)
        n34.data = text(o.initials)
        n37.data = text(o.customer)
        n39.data = text(o.email)
        attr(n41, 'data-status', o.status)
        n42.data = text(o.word)
        n44.data = text(o.date)
        n46.data = text(o.money)
        n47show(Boolean(o.open))
      }
      update(o)
      return { node: n26, update }
    })
    n11.append(n25)
    const n59 = document.createComment('if')
    const n59show = toggle(n59, () => {
      const n60 = document.createElement('p')
      n60.setAttribute('data-slot', "dashboard-orders-empty")
      const n61 = document.createTextNode("No orders with this status.")
      n60.append(n61)
      return { nodes: [n60], update: () => {
      } }
    }, undefined)
    n11.append(n59)
    n1.append(n11)
    n0.append(n1)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      n4.data = text(state.heading)
      n6list(state.tabs)
      attr(n19, 'aria-sort', state.sortDate)
      attr(n22, 'aria-sort', state.sortTotal)
      n25list(state.rows)
      n59show(Boolean(state.empty))
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-orders', controller: controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#controller.destroy()
  }
}

export function defineDashboardOrders(tag = 'us-dashboard-orders') {
  if (!customElements.get(tag)) customElements.define(tag, DashboardOrdersElement)
}
