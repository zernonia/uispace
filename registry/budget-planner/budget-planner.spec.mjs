import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import RatioSlider from '../ratio-slider/ratio-slider.spec.mjs'
import DonutChart from '../donut-chart/donut-chart.spec.mjs'

export default defineComponent({
  name: 'BudgetPlanner',
  slug: 'budget-planner',
  block: 'Tools',
  description: 'A budget planner: two ratio sliders split income into spending and saving, and spending into needs and wants; the donut follows.',
  controller: { create: 'createBudgetPlanner', from: '@uispace/core/blocks/budget-planner', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'income', type: 'number', sync: 'setIncome' },
    { name: 'save', type: 'number', sync: 'setSave', optional: true },
    { name: 'needs', type: 'number', sync: 'setNeeds', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [
    { name: 'change', type: '{ needs: number; wants: number; savings: number }', option: 'onChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      spend: 'Set the share of income that is spent, 0 to 100; the rest is saved.',
      needs: 'Set the share of spending that goes on needs, 0 to 100; the rest is wants.',
    },
  },
  mount: 'root',
  template: section('budget-planner', [
    head(),
    el('div', { 'data-slot': 'budget-planner-grid' }, [
      panel('split', text('state.income'), [
        el('p', { 'data-slot': 'block-note' }, ['Spend or save']),
        use(RatioSlider, { ':value': 'state.spend', leftLabel: 'Spend', rightLabel: 'Save', ':step': '5', '@change': 'controller.spend($event.value)' }),
        el('p', { 'data-slot': 'block-note' }, ['Of what you spend']),
        use(RatioSlider, { ':value': 'state.needsShare', leftLabel: 'Needs', rightLabel: 'Wants', ':step': '5', '@change': 'controller.needs($event.value)' }),
      ], { aside: el('span', { 'data-slot': 'block-note' }, ['a month']) }),
      panel('result', 'Your month', [
        use(DonutChart, { ':data': 'state.slices', label: 'Monthly' }),
        el('dl', { 'data-slot': 'block-figures' }, [each('f', 'state.figures', 'f.id', el('div', {}, [el('dt', {}, [text('f.label'), ' · ', text('f.share')]), el('dd', {}, [text('f.value')])]))]),
        el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.yearly')]),
      ]),
    ]),
  ]),
  demo: { props: { heading: "'Plan your month'", subheading: "'Slide the splits; the money follows.'", income: '5400' }, events: { change: '`Needs ${e.needs}, wants ${e.wants}, savings ${e.savings}`' } },
})
