import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import NumberTicker from '../number-ticker/number-ticker.spec.mjs'
import HeatmapChart from '../heatmap-chart/heatmap-chart.spec.mjs'
import BarList from '../bar-list/bar-list.spec.mjs'

export default defineComponent({
  name: 'DashboardContributions',
  slug: 'dashboard-contributions',
  block: 'Dashboard',
  description: 'A year of activity: a heatmap, the total counting up, streaks, the best day and a breakdown by language.',
  controller: { create: 'createDashboardContributions', from: '@uispace/core/blocks/dashboard-contributions', types: ['HeatDatum', 'BarListItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'days', type: 'HeatDatum[]', sync: 'setDays' },
    { name: 'languages', type: 'BarListItem[]', sync: 'setLanguages' },
    { name: 'unit', type: 'string', sync: 'setUnit', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: section('dashboard-contributions', [
    head(),
    el('div', { 'data-slot': 'dashboard-contributions-top' }, [
      el('p', { 'data-slot': 'dashboard-contributions-total' }, [use(NumberTicker, { ':value': 'state.total' }), el('span', {}, [text('state.unit'), ' this half-year'])]),
      el('dl', { 'data-slot': 'block-figures' }, [
        each('f', 'state.figures', 'f.id', el('div', {}, [el('dt', {}, [text('f.label')]), el('dd', {}, [text('f.value')])])),
      ]),
    ]),
    el('div', { 'data-slot': 'dashboard-contributions-grid' }, [
      panel('heatmap', 'Activity', [use(HeatmapChart, { ':data': 'state.days', ':unit': 'state.unit' })]),
      panel('languages', 'Languages', [use(BarList, { ':data': 'state.languages', valueLabel: 'Commits' })]),
    ]),
  ]),
  demo: { imports: ['activity', 'languages'], props: { heading: "'Contributions'", subheading: "'Every day you shipped something.'", days: 'activity', languages: 'languages' } },
})
