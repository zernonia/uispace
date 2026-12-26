// Generated from registry/orders-table/orders-table.spec.mjs: edit the spec, then run `pnpm generate`.
// Orders: a sortable table narrowed by a status filter and a search, with counts per status.
// <us-orders-table>: set `heading`, `subheading`, `orders`, `currency` as properties, listen for  (the event's detail).
import { createOrdersTable, type OrderRow } from '@uispace/core/blocks/orders-table'
import { attr, keyed, text, toggle } from '@uispace/web/render'
import { defineExpandingSearch } from './expanding-search'
import { defineNativeSelect } from './native-select'
import { defineDataTable } from './data-table'

export class OrdersTableElement extends HTMLElement {

  #controller = createOrdersTable({
    heading: undefined,
    subheading: undefined,
    orders: [] as OrderRow[],
    currency: undefined,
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

  #orders: OrderRow[] = [] as OrderRow[]
  get orders(): OrderRow[] { return this.#orders }
  set orders(value: OrderRow[]) {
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
    defineExpandingSearch()
    defineNativeSelect()
    defineDataTable()
    const controller = this.#controller
    // Lays out as its root, like the other frameworks' components (its class goes on the root).
    this.style.display = 'contents'
    // Children the page put inside the element fill its slots.
    let state = controller.getState()
    let root!: HTMLElement
    const n0 = document.createElement('section')
    n0.setAttribute('data-slot', "orders-table")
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
    n7.setAttribute('data-slot', "orders-table-bar")
    const n8 = document.createElement('ul')
    const n9 = document.createComment('each')
    const n9list = keyed(n9, (c: any) => c.id, (c: any) => {
      const n10 = document.createElement('li')
      const n11 = document.createElement('button')
      n11.setAttribute('type', "button")
      n11.addEventListener('click', () => controller.status(c.id))
      const n12 = document.createTextNode('')
      n11.append(n12)
      const n13 = document.createElement('b')
      const n14 = document.createTextNode('')
      n13.append(n14)
      n11.append(n13)
      n10.append(n11)
      const update = (next: any) => {
        c = next
        attr(n11, 'aria-pressed', c.on ? 'true' : 'false')
        n12.data = text(c.label)
        n14.data = text(c.n)
      }
      update(c)
      return { node: n10, update }
    })
    n8.append(n9)
    n7.append(n8)
    const n15 = document.createElement('div')
    const n16 = document.createElement('us-expanding-search') as any
    n16.addEventListener('query', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.search($event.query) })
    n15.append(n16)
    const n17 = document.createElement('us-native-select') as any
    n17.addEventListener('valuechange', (ev: Event) => { const $event = (ev as CustomEvent).detail; controller.status($event.value) })
    n15.append(n17)
    n7.append(n15)
    n0.append(n7)
    const n18 = document.createElement('us-data-table') as any
    n0.append(n18)
    const n19 = document.createElement('p')
    n19.setAttribute('data-slot', "block-note")
    n19.setAttribute('aria-live', "polite")
    const n20 = document.createTextNode('')
    n19.append(n20)
    n0.append(n19)
    const update = () => {
      state = controller.getState()
      attr(n0, 'data-visible', state.visible ? '' : undefined)
      attr(n0, 'class', (this.className || undefined))
      n1show(Boolean(state.heading))
      n9list(state.counts)
      if (n17.options !== (state.options)) n17.options = state.options
      if (n17.value !== (state.status)) n17.value = state.status
      if (n18.columns !== (state.columns)) n18.columns = state.columns
      if (n18.rows !== (state.rows)) n18.rows = state.rows
      n20.data = text(state.shown)
    }
    update()
    this.replaceChildren(n0)
    this.#unsubscribe = controller.subscribe(update)
    this.#update = update
    Reflect.set(root, Symbol.for('uispace'), { name: 'orders-table', controller: controller, agent: {'actions':{'status':'Show one status: pass it as on the filter.','search':'Filter the orders: pass the search text.'}} })
    controller.mount(root)
  }

  disconnectedCallback() {
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.#update = undefined
    this.#controller.destroy()
  }
}

export function defineOrdersTable(tag = 'us-orders-table') {
  if (!customElements.get(tag)) customElements.define(tag, OrdersTableElement)
}
