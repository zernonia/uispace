import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Status from '../status/status.spec.mjs'
import DataTable from '../data-table/data-table.spec.mjs'
import QrCode from '../qr-code/qr-code.spec.mjs'
import Clipboard from '../clipboard/clipboard.spec.mjs'

export default defineComponent({
  name: 'InvoiceCard',
  slug: 'invoice-card',
  block: 'Commerce',
  description: 'An invoice: the lines and totals, a link and QR code to pay, and Mark paid.',
  controller: { create: 'createInvoiceCard', from: '@uispace/core/blocks/invoice-card', types: ['InvoiceLine'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'number', type: 'string', sync: 'setNumber' },
    { name: 'client', type: 'string', sync: 'setClient' },
    { name: 'due', type: 'string', sync: 'setDue' },
    { name: 'lines', type: 'InvoiceLine[]', sync: 'setLines' },
    { name: 'tax', type: 'number', sync: 'setTax', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'link', type: 'string', sync: 'setLink', optional: true },
  ],
  events: [
    { name: 'paid', type: '{ number: string; total: number }', option: 'onPaid' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pay: 'Mark the invoice as paid.',
    },
    // A person approves these first.
    confirm: { pay: 'Mark the invoice as paid.' },
  },
  mount: 'root',
  template: section('invoice-card', [
    head(),
    el('article', { 'data-slot': 'invoice-card-sheet', ':data-paid': "state.paid ? '' : undefined" }, [
      el('header', {}, [el('div', {}, [el('small', {}, ['Invoice']), el('b', {}, [text('state.number')]), el('small', {}, ['Billed to ', text('state.client')])]), use(Status, { ':status': 'state.status', ':label': 'state.statusLabel' })]),
      use(DataTable, { ':columns': 'state.columns', ':rows': 'state.rows' }),
      el('dl', { 'data-slot': 'invoice-card-totals' }, [each('t', 'state.totals', 't.id', el('div', {}, [el('dt', {}, [text('t.label')]), el('dd', {}, [text('t.value')])]))]),
      el('footer', {}, [
        use(QrCode, { ':value': 'state.link', label: 'Scan to pay' }),
        el('div', {}, [el('small', {}, ['Pay online']), use(Clipboard, { ':value': 'state.link' }), el('button', { type: 'button', 'data-slot': 'button', ':disabled': 'state.paid', '@click': 'controller.pay()' }, [text('state.paidLabel')])]),
      ]),
    ]),
  ]),
  demo: { imports: ['invoiceLines'], props: { heading: "'Invoice'", subheading: "''", number: "'INV-1042'", client: "'Northwind Ltd'", due: "'Jan 15'", lines: 'invoiceLines' }, events: { paid: '`Paid ${e.number}`' } },
})
