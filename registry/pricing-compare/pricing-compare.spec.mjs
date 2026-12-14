import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PricingCompare',
  slug: 'pricing-compare',
  block: 'Pricing',
  description: 'A plan comparison table: plans across the top, features down the side, ticks and values in the cells; the column under the pointer lights up.',
  controller: { create: 'createPricingCompare', from: '@uispace/core/blocks/pricing-compare', types: ['CompareRow'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'plans', type: 'string[]', sync: 'setPlans' },
    { name: 'rows', type: 'CompareRow[]', sync: 'setRows' },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      point: 'Light one plan’s column by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'pricing-compare', 'data-block': '', ref: 'root'}, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')])]),
    el('div', { 'data-slot': 'pricing-compare-scroll', tabindex: '0', role: 'region', ':aria-label': 'state.title' }, [
      el('table', { 'data-slot': 'pricing-compare-table' }, [
        el('thead', {}, [el('tr', {}, [
          el('th', { scope: 'col' }, [el('span', { 'data-slot': 'sr-only' }, ['Feature'])]),
          each('h', 'state.heads', 'h.id', el('th', { scope: 'col', ':data-featured': "h.featured ? '' : undefined", ':data-hot': "h.hot ? '' : undefined", ':data-col': 'h.index' }, [text('h.name')])),
        ])]),
        el('tbody', {}, [
          each('r', 'state.rows', 'r.id', el('tr', {}, [
            el('th', { scope: 'row' }, [text('r.feature')]),
            each('c', 'r.cells', 'c.id', el('td', { ':data-featured': "c.featured ? '' : undefined", ':data-hot': "c.hot ? '' : undefined", ':data-col': 'c.index' }, [
              when('c.yes', el('span', { 'data-slot': 'pricing-compare-yes', role: 'img', 'aria-label': 'Included' })),
              when('c.no', el('span', { 'data-slot': 'pricing-compare-no', role: 'img', 'aria-label': 'Not included' })),
              when('c.text', el('span', {}, [text('c.text')])),
            ])),
          ])),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['comparePlans', 'compareRows'], props: { title: "'Compare plans'", plans: 'comparePlans', rows: 'compareRows' } },
})
