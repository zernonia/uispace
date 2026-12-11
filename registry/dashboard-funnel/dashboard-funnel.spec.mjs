import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import FunnelChart from '../funnel-chart/funnel-chart.spec.mjs'
import DonutChart from '../donut-chart/donut-chart.spec.mjs'

export default defineComponent({
  name: 'DashboardFunnel',
  slug: 'dashboard-funnel',
  block: 'Dashboard',
  description: 'A conversion funnel beside where sign-ups came from, with the conversion rate and the biggest drop worked out.',
  controller: { create: 'createDashboardFunnel', from: '@uiverse/core/blocks/dashboard-funnel', types: ['ChartDatum', 'DonutDatum'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'steps', type: 'ChartDatum[]', sync: 'setSteps' },
    { name: 'sources', type: 'DonutDatum[]', sync: 'setSources' },
    { name: 'sourcesLabel', type: 'string', sync: 'setSourcesLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: section('dashboard-funnel', [
    head(),
    el('dl', { 'data-slot': 'block-figures', 'data-cards': '' }, [
      each('f', 'state.figures', 'f.id', el('div', {}, [el('dt', {}, [text('f.label')]), el('dd', {}, [text('f.value')]), el('small', {}, [text('f.note')])])),
    ]),
    el('div', { 'data-slot': 'dashboard-funnel-grid' }, [
      panel('funnel', 'Funnel', [use(FunnelChart, { ':data': 'state.steps' })]),
      panel('sources', 'Where they came from', [use(DonutChart, { ':data': 'state.sources', ':label': 'state.sourcesLabel' })]),
    ]),
  ]),
  demo: { imports: ['signupFunnel', 'signupSources'], props: { heading: "'From visit to paid'", subheading: "'Where people come from, and where they leave.'", steps: 'signupFunnel', sources: 'signupSources' } },
})
