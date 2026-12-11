import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import GaugeChart from '../gauge-chart/gauge-chart.spec.mjs'
import ProgressRing from '../progress-ring/progress-ring.spec.mjs'

export default defineComponent({
  name: 'DashboardGoals',
  slug: 'dashboard-goals',
  block: 'Dashboard',
  description: 'Goals as rings that fill to how far along each is, and an overall score on a gauge.',
  controller: { create: 'createDashboardGoals', from: '@uiverse/core/blocks/dashboard-goals', types: ['GoalItem', 'GaugeZone'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'goals', type: 'GoalItem[]', sync: 'setGoals' },
    { name: 'score', type: 'number', sync: 'setScore' },
    { name: 'scoreLabel', type: 'string', sync: 'setScoreLabel', optional: true },
    { name: 'zones', type: 'GaugeZone[]', sync: 'setZones', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: section('dashboard-goals', [
    head(),
    el('div', { 'data-slot': 'dashboard-goals-grid' }, [
      panel('score', text('state.scoreLabel'), [use(GaugeChart, { ':value': 'state.score', ':zones': 'state.zones', ':label': 'state.scoreLabel' })]),
      panel('goals', 'Quarter goals', [
        el('ul', { 'data-slot': 'dashboard-goals-list' }, [
          each('g', 'state.goals', 'g.id', el('li', { ':data-met': "g.met ? '' : undefined" }, [
            use(ProgressRing, { ':value': 'g.percent' }),
            el('div', {}, [el('b', {}, [text('g.label')]), el('small', {}, [text('g.text')])]),
          ])),
        ]),
      ], { aside: el('span', { 'data-slot': 'block-note' }, [text('state.met')]) }),
    ]),
  ]),
  demo: { imports: ['quarterGoals', 'gaugeZones'], props: { heading: "'This quarter'", subheading: "'Four goals, one score.'", goals: 'quarterGoals', score: '78', zones: 'gaugeZones' } },
})
