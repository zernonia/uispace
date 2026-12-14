import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import PillTabs from '../pill-tabs/pill-tabs.spec.mjs'
import RadialBarChart from '../radial-bar-chart/radial-bar-chart.spec.mjs'
import Sparkline from '../sparkline/sparkline.spec.mjs'

export default defineComponent({
  name: 'ActivityRings',
  slug: 'activity-rings',
  block: 'Health',
  description: 'Activity rings for move, exercise and stand, a sparkline of each over the week, and the day to look at.',
  controller: { create: 'createActivityRings', from: '@uispace/core/blocks/activity-rings', types: ['RingDay'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'days', type: 'RingDay[]', sync: 'setDays' },
    { name: 'day', type: 'string', sync: 'setDay', optional: true },
  ],
  events: [
    { name: 'dayChange', type: '{ id: string }', option: 'onDayChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Look at one day: pass its id from state.',
    },
  },
  mount: 'root',
  template: section('activity-rings', [
    head(),
    use(PillTabs, { ':items': 'state.tabs', ':value': 'state.dayId', '@change': 'controller.pick($event.item.id)' }),
    el('div', { 'data-slot': 'activity-rings-grid' }, [
      panel('rings', 'Today', [use(RadialBarChart, { ':data': 'state.rings', ':label': 'state.closed' })]),
      el('ul', { 'data-slot': 'activity-rings-trends' }, [
        each('t', 'state.trends', 't.id', el('li', {}, [el('div', {}, [el('b', {}, [text('t.label')]), el('small', {}, [text('t.text')])]), use(Sparkline, { ':data': 't.data', ':label': 't.label' })])),
      ]),
    ]),
  ]),
  demo: { imports: ['ringDays'], props: { heading: "'Close your rings'", subheading: "'Move, exercise, stand.'", days: 'ringDays' }, events: { dayChange: '`Day ${e.id}`' } },
})
