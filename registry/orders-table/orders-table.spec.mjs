import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ExpandingSearch from '../expanding-search/expanding-search.spec.mjs'
import NativeSelect from '../native-select/native-select.spec.mjs'
import DataTable from '../data-table/data-table.spec.mjs'

export default defineComponent({
  name: 'OrdersTable',
  slug: 'orders-table',
  block: 'Application',
  description: 'Orders: a sortable table narrowed by a status filter and a search, with counts per status.',
  controller: { create: 'createOrdersTable', from: '@uispace/core/blocks/orders-table', types: ['OrderRow'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'orders', type: 'OrderRow[]', sync: 'setOrders' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      status: 'Show one status: pass it as on the filter.',
      search: 'Filter the orders: pass the search text.',
    },
  },
  mount: 'root',
  template: section('orders-table', [
    head(),
    el('div', { 'data-slot': 'orders-table-bar' }, [
      el('ul', {}, [each('c', 'state.counts', 'c.id', el('li', {}, [el('button', { type: 'button', ':aria-pressed': "c.on ? 'true' : 'false'", '@click': 'controller.status(c.id)' }, [text('c.label'), el('b', {}, [text('c.n')])])]))]),
      el('div', {}, [
        use(ExpandingSearch, { '@query': 'controller.search($event.query)' }),
        use(NativeSelect, { ':options': 'state.options', ':value': 'state.status', '@valueChange': 'controller.status($event.value)' }),
      ]),
    ]),
    use(DataTable, { ':columns': 'state.columns', ':rows': 'state.rows' }),
    el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.shown')]),
  ]),
  demo: { imports: ['orderRows'], props: { heading: "'Orders'", subheading: "'Search, filter, sort.'", orders: 'orderRows' } },
})
