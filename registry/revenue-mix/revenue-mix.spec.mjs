import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import NumberTicker from '../number-ticker/number-ticker.spec.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import PieChart from '../pie-chart/pie-chart.spec.mjs'
import ColumnChart from '../column-chart/column-chart.spec.mjs'

export default defineComponent({
  name: 'RevenueMix',
  slug: 'revenue-mix',
  block: 'Dashboard',
  description: 'Revenue mix: switch the view and the pie, the monthly columns and the total all redraw.',
  controller: { create: 'createRevenueMix', from: '@uispace/core/blocks/revenue-mix', types: ['MixView'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'views', type: 'MixView[]', sync: 'setViews' },
    { name: 'current', type: 'string', sync: 'setCurrent', optional: true },
  ],
  events: [
    { name: 'viewChange', type: '{ view: string }', option: 'onViewChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Switch the view: pass its id.',
    },
  },
  mount: 'root',
  template: section('revenue-mix', [
    head(),
    el('div', { 'data-slot': 'revenue-mix-bar' }, [
      el('p', {}, [el('small', {}, ['Revenue this year']), el('b', {}, [use(NumberTicker, { ':value': 'state.total', ':format': 'state.format' })]), el('span', { 'data-slot': 'block-note' }, [text('state.lead')])]),
      use(PillTabs, { ':items': 'state.tabs', ':value': 'state.viewId', '@change': 'controller.pick($event.item.id)' }),
    ]),
    el('div', { 'data-slot': 'revenue-mix-grid' }, [
      panel('share', 'Share', [use(PieChart, { ':data': 'state.slices' })]),
      panel('monthly', 'By month', [use(ColumnChart, { ':series': 'state.series', ':data': 'state.rows', ':stacked': 'true' })]),
    ]),
  ]),
  demo: { imports: ['mixViews'], props: { heading: "'Where the money comes from'", subheading: "'Switch between products and regions.'", views: 'mixViews' }, events: { viewChange: '`View: ${e.view}`' } },
})
