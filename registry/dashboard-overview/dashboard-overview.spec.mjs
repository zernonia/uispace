import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import StatCard from '../stat-card/stat-card.spec.mjs'
import AreaChart from '../area-chart/area-chart.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'

export default defineComponent({
  name: 'DashboardOverview',
  slug: 'dashboard-overview',
  block: 'Dashboard',
  description: 'A dashboard overview: switch the range and the stat cards, the traffic chart and the top pages all redraw.',
  controller: { create: 'createDashboardOverview', from: '@uispace/core/blocks/dashboard-overview', types: ['OverviewRange', 'OverviewStat'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'ranges', type: 'OverviewRange[]', sync: 'setRanges' },
    { name: 'range', type: 'string', sync: 'setRange', optional: true },
  ],
  events: [
    { name: 'rangeChange', type: '{ range: string }', option: 'onRangeChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      range: 'Switch the time range: pass its id.',
    },
  },
  mount: 'root',
  template: section('dashboard-overview', [
    head(),
    el('div', { 'data-slot': 'dashboard-overview-bar' }, [
      el('p', {}, ['Overview']),
      use(PillTabs, { ':items': 'state.tabs', ':value': 'state.rangeId', '@change': 'controller.range($event.item.id)' }),
    ]),
    el('ul', { 'data-slot': 'dashboard-overview-stats' }, [
      each('s', 'state.stats', 's.id', el('li', {}, [use(StatCard, { ':label': 's.label', ':value': 's.value', ':previous': 's.previous', ':format': 's.format', ':points': 's.points', ':better': 's.better', ':period': 's.period' })])),
    ]),
    el('div', { 'data-slot': 'dashboard-overview-grid' }, [
      panel('traffic', 'Traffic by source', [use(AreaChart, { ':series': 'state.series', ':data': 'state.rows' })]),
      panel('pages', 'Top pages', [use(BarList, { ':data': 'state.pages', valueLabel: 'Views' })]),
    ]),
  ]),
  demo: { imports: ['overviewRanges'], props: { heading: "'Your numbers at a glance'", subheading: "'Switch the range: every card and chart follows.'", ranges: 'overviewRanges' }, events: { rangeChange: '`Range: ${e.range}`' } },
})
