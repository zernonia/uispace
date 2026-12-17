import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'DashboardOrders',
  slug: 'dashboard-orders',
  block: 'Dashboard',
  description: 'Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.',
  controller: { create: 'createDashboardOrders', from: '@uispace/core/blocks/dashboard-orders', types: ['Order'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'orders', type: 'Order[]', sync: 'setOrders' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [{ name: 'refund', type: '{ id: string }', option: 'onRefund' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      status: 'Show one status: pass "paid", "pending", "refunded" or "failed"; "" shows all.',
      sort: 'Sort by "date" or "total"; the same again reverses.',
      toggle: 'Open or close an order’s lines: pass the order id.',
      refund: 'Refund an order: pass the order id.',
    },
    // A person approves these first.
    confirm: { refund: 'Refund an order.' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'dashboard-orders', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'dashboard-orders-card' }, [
      el('header', { 'data-slot': 'dashboard-orders-head' }, [
        el('h2', {}, [text('state.heading')]),
        prim('Tabs', { 'data-part': 'dashboard-orders-root', ':value': 'state.statusPick', '@valueChange': 'controller.status($value)' }, [prim('TabsList', { 'data-part': 'dashboard-orders-tabs', 'aria-label': 'Status' }, [prim('TabsIndicator'), 
          each('t', 'state.tabs', 't.id', prim('TabsTab', { ':value': 't.id' }, [text('t.label'), el('small', {}, [text('t.n')])])),
        ])]),
      ]),
      el('div', { 'data-slot': 'dashboard-orders-table', role: 'table', 'aria-label': 'Orders' }, [
        el('div', { 'data-slot': 'dashboard-orders-row', 'data-head': '', role: 'row' }, [
          el('span', { role: 'columnheader' }, ['Order']),
          el('span', { role: 'columnheader' }, ['Customer']),
          el('span', { role: 'columnheader' }, ['Status']),
          el('span', { role: 'columnheader', ':aria-sort': 'state.sortDate' }, [el('button', { type: 'button', 'data-slot': 'dashboard-orders-sort', '@click': "controller.sort('date')" }, ['Date'])]),
          el('span', { role: 'columnheader', ':aria-sort': 'state.sortTotal' }, [el('button', { type: 'button', 'data-slot': 'dashboard-orders-sort', '@click': "controller.sort('total')" }, ['Total'])]),
        ]),
        each('o', 'state.rows', 'o.id', el('div', { 'data-slot': 'dashboard-orders-group', role: 'rowgroup', '--i': 'o.i', ':data-open': "o.open ? '' : undefined" }, [
          el('div', { 'data-slot': 'dashboard-orders-row', role: 'row' }, [
            el('span', { role: 'cell' }, [el('button', { type: 'button', 'data-slot': 'dashboard-orders-id', ':aria-expanded': "o.open ? 'true' : 'false'", '@click': 'controller.toggle(o.id)' }, ['#', text('o.id')])]),
            el('span', { role: 'cell', 'data-slot': 'dashboard-orders-who' }, [el('i', { 'aria-hidden': 'true' }, [text('o.initials')]), el('span', {}, [el('b', {}, [text('o.customer')]), el('small', {}, [text('o.email')])])]),
            el('span', { role: 'cell' }, [el('span', { 'data-slot': 'dashboard-orders-status', ':data-status': 'o.status' }, [text('o.word')])]),
            el('span', { role: 'cell', 'data-slot': 'dashboard-orders-date' }, [text('o.date')]),
            el('span', { role: 'cell', 'data-slot': 'dashboard-orders-total' }, [text('o.money')]),
          ]),
          when('o.open', el('div', { 'data-slot': 'dashboard-orders-detail', role: 'row' }, [
            el('div', { role: 'cell' }, [
              el('small', {}, [text('o.count')]),
              el('ul', {}, [each('it', 'o.list', 'it.id', el('li', {}, [text('it.t')]))]),
              when('o.canRefund', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.refund(o.id)' }, ['Refund'])),
            ]),
          ])),
        ])),
        when('state.empty', el('p', { 'data-slot': 'dashboard-orders-empty' }, ['No orders with this status.'])),
      ]),
    ]),
  ]),
  demo: { imports: ['orders'], props: { orders: 'orders' }, events: { refund: '`Refunded #${e.id}`' } },
})
