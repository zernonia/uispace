import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import NativeSelect from '../native-select/native-select.spec.mjs'
import ScatterChart from '../scatter-chart/scatter-chart.spec.mjs'
import DataTable from '../data-table/data-table.spec.mjs'

export default defineComponent({
  name: 'DealsPipeline',
  slug: 'deals-pipeline',
  block: 'Dashboard',
  description: 'Deals by size and days open on a scatter, the biggest in a table, and an owner filter that narrows both.',
  controller: { create: 'createDealsPipeline', from: '@uispace/core/blocks/deals-pipeline', types: ['Deal'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'deals', type: 'Deal[]', sync: 'setDeals' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [
    { name: 'filter', type: '{ owner: string }', option: 'onFilter' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show one owner’s deals: pass the owner as on the filter.',
    },
  },
  mount: 'root',
  template: section('deals-pipeline', [
    head(),
    el('div', { 'data-slot': 'deals-pipeline-bar' }, [
      el('dl', { 'data-slot': 'block-figures' }, [each('f', 'state.figures', 'f.id', el('div', {}, [el('dt', {}, [text('f.label')]), el('dd', {}, [text('f.value')])]))]),
      use(NativeSelect, { ':options': 'state.options', ':value': 'state.owner', '@valueChange': 'controller.filter($event.value)' }),
    ]),
    el('div', { 'data-slot': 'deals-pipeline-grid' }, [
      panel('scatter', 'Value by days open', [use(ScatterChart, { ':series': 'state.series', ':points': 'state.points', xLabel: 'Days open', yLabel: 'Value' })]),
      panel('top', 'Biggest deals', [use(DataTable, { ':columns': 'state.columns', ':rows': 'state.rows' })]),
    ]),
  ]),
  demo: { imports: ['deals'], props: { heading: "'Pipeline'", subheading: "'Every open and won deal this quarter.'", deals: 'deals' }, events: { filter: '`Owner: ${e.owner}`' } },
})
