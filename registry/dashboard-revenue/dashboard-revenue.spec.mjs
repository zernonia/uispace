import { defineComponent, el, text, each, use } from '../spec.mjs'
import AreaChart from '../area-chart/area-chart.spec.mjs'
import PieChart from '../pie-chart/pie-chart.spec.mjs'

export default defineComponent({
  name: 'DashboardRevenue',
  slug: 'dashboard-revenue',
  block: 'Dashboard',
  description: 'A revenue panel: switch the range and the total counts to its new value while the stacked area chart and the breakdown pie morph with it.',
  controller: { create: 'createDashboardRevenue', from: '@uispace/core/blocks/dashboard-revenue', types: ['RevenueRange', 'ChartSeries'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    // The revenue streams drawn in the area chart.
    { name: 'series', type: 'ChartSeries[]', sync: 'setSeries' },
    // One entry per range tab: id, label, total, delta, the chart rows and the pie breakdown.
    { name: 'ranges', type: 'RevenueRange[]', sync: 'setRanges' },
    // The range shown first (its id).
    { name: 'range', type: 'string', sync: 'setRange', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [{ name: 'rangeChange', type: '{ id: string }', option: 'onRangeChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Switch the time range: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'dashboard-revenue', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'dashboard-revenue-layout' }, [
      el('div', { 'data-slot': 'dashboard-card', 'data-wide': '' }, [
        el('header', { 'data-slot': 'dashboard-card-head' }, [
          el('div', {}, [
            el('h2', { 'data-slot': 'dashboard-heading' }, [text('state.heading')]),
            el('p', { 'data-slot': 'dashboard-total' }, [
              el('span', { 'data-slot': 'sr-only' }, [text('state.final')]),
              el('b', { 'aria-hidden': 'true' }, [text('state.total')]),
              el('span', { 'data-slot': 'dashboard-delta', ':data-up': "state.up ? '' : undefined" }, [el('span', { 'aria-hidden': 'true' }, [text('state.delta')]), el('span', { 'data-slot': 'sr-only' }, [text('state.deltaLabel')])]),
            ]),
          ]),
          el('div', { 'data-slot': 'dashboard-ranges', role: 'group', 'aria-label': 'Range' }, [
            each('t', 'state.tabs', 't.id', el('button', { type: 'button', 'data-slot': 'dashboard-range', ':aria-pressed': "t.active ? 'true' : 'false'", '@click': 'controller.select(t.id)' }, [text('t.label')])),
          ]),
        ]),
        use(AreaChart, { ':series': 'state.series', ':data': 'state.rows', ':stacked': 'true', ':format': "{ notation: 'compact' }" }),
      ]),
      el('div', { 'data-slot': 'dashboard-card' }, [
        el('header', { 'data-slot': 'dashboard-card-head' }, [el('div', {}, [el('h3', { 'data-slot': 'dashboard-subheading' }, ['Breakdown']), el('p', { 'data-slot': 'dashboard-note' }, [text('state.period')])])]),
        use(PieChart, { ':data': 'state.breakdown', ':format': "{ style: 'currency', currency: 'USD', notation: 'compact' }" }),
      ]),
    ]),
  ]),
  demo: { imports: ['revenueStreams', 'revenueRanges'], props: { heading: "'Revenue'", series: 'revenueStreams', ranges: 'revenueRanges' }, events: { rangeChange: '`Showing ${e.id}`' } },
})
