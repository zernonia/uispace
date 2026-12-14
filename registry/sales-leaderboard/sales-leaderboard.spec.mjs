import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import NumberTicker from '../number-ticker/number-ticker.spec.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import BarChart from '../bar-chart/bar-chart.spec.mjs'

export default defineComponent({
  name: 'SalesLeaderboard',
  slug: 'sales-leaderboard',
  block: 'Dashboard',
  description: 'A sales leaderboard: reps ranked, a bar chart and the total; switch the period to re-rank.',
  controller: { create: 'createSalesLeaderboard', from: '@uispace/core/blocks/sales-leaderboard', types: ['Rep'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'reps', type: 'Rep[]', sync: 'setReps' },
    { name: 'periods', type: '{ id: string; label: string }[]', sync: 'setPeriods' },
    { name: 'period', type: 'string', sync: 'setPeriod', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [
    { name: 'periodChange', type: '{ id: string }', option: 'onPeriodChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Switch the period: pass its id.',
    },
  },
  mount: 'root',
  template: section('sales-leaderboard', [
    head(),
    el('div', { 'data-slot': 'sales-leaderboard-bar' }, [
      el('p', {}, [el('small', {}, ['Closed this period']), el('b', {}, [use(NumberTicker, { ':value': 'state.total', ':format': 'state.format' })])]),
      use(PillTabs, { ':items': 'state.tabs', ':value': 'state.periodId', '@change': 'controller.pick($event.item.id)' }),
    ]),
    el('div', { 'data-slot': 'sales-leaderboard-grid' }, [
      el('ol', { 'data-slot': 'sales-leaderboard-list' }, [
        each('r', 'state.board', 'r.id', el('li', { ':data-top': "r.top ? '' : undefined" }, [
          el('span', { 'data-slot': 'sales-leaderboard-rank' }, [text('r.rank')]),
          el('span', { 'data-slot': 'social-post-avatar', 'aria-hidden': 'true' }, [when('r.avatar', el('img', { ':src': 'r.avatar', alt: '', decoding: 'async' })), text('r.initials')]),
          el('b', {}, [text('r.name')]),
          el('span', {}, [text('r.amount')]),
        ])),
      ]),
      panel('bars', 'By rep', [use(BarChart, { ':data': 'state.bars' })]),
    ]),
  ]),
  demo: { imports: ['salesReps', 'salesPeriods'], props: { heading: "'Leaderboard'", subheading: "'Who closed the most.'", reps: 'salesReps', periods: 'salesPeriods' }, events: { periodChange: '`Period ${e.id}`' } },
})
