import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PricingSingle',
  slug: 'pricing-single',
  block: 'Pricing',
  description: 'One plan priced per seat: a monthly or yearly switch, a seat stepper and a total that follows, with what is included ticking in.',
  controller: { create: 'createPricingSingle', from: '@uispace/core/blocks/pricing-single', types: [] },
  props: [
    { name: 'plan', type: 'string', sync: 'setPlan' },
    { name: 'text', type: 'string', sync: 'setText', optional: true },
    { name: 'monthly', type: 'number', sync: 'setMonthly' },
    { name: 'yearly', type: 'number', sync: 'setYearly' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'features', type: 'string[]', sync: 'setFeatures' },
    { name: 'minSeats', type: 'number', sync: 'setMinSeats', optional: true },
  ],
  events: [{ name: 'choose', type: '{ seats: number; yearly: boolean; total: number }', option: 'onChoose' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      period: 'Bill yearly (true) or monthly (false).',
      seats: 'Add or take away seats: pass how many, negative to take away.',
      choose: 'Choose the plan as it is set.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'pricing-single', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'pricing-single-card' }, [
      el('div', { 'data-slot': 'pricing-single-main' }, [
        el('h2', {}, [text('state.plan')]),
        el('p', {}, [text('state.text')]),
        el('div', { 'data-slot': 'pricing-single-period', role: 'radiogroup', 'aria-label': 'Billing period' }, [
          el('button', { type: 'button', role: 'radio', ':aria-checked': "state.yearly ? 'false' : 'true'", '@click': 'controller.period(false)' }, ['Monthly']),
          el('button', { type: 'button', role: 'radio', ':aria-checked': "state.yearly ? 'true' : 'false'", '@click': 'controller.period(true)' }, ['Yearly', when('state.save', el('em', {}, [text('state.save')]))]),
        ]),
        el('ul', { 'data-slot': 'pricing-single-features' }, [each('f', 'state.features', 'f.id', el('li', { '--i': 'f.i' }, [text('f.f')]))]),
      ]),
      el('div', { 'data-slot': 'pricing-single-side' }, [
        el('p', { 'data-slot': 'pricing-single-per' }, [el('b', {}, [text('state.per')]), el('small', {}, [' per seat / month'])]),
        el('div', { 'data-slot': 'pricing-single-seats' }, [
          el('span', {}, ['Seats']),
          el('div', {}, [
            el('button', { type: 'button', 'aria-label': 'Fewer seats', ':disabled': 'state.fewest', '@click': 'controller.seats(-1)' }, ['−']),
            el('output', { 'aria-live': 'polite' }, [text('state.seats')]),
            el('button', { type: 'button', 'aria-label': 'More seats', '@click': 'controller.seats(1)' }, ['+']),
          ]),
        ]),
        el('p', { 'data-slot': 'pricing-single-total' }, [el('span', {}, ['Total']), el('b', { 'aria-live': 'polite' }, [text('state.total'), el('small', {}, [' / mo'])])]),
        el('small', { 'data-slot': 'pricing-single-billed' }, [text('state.billed')]),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.choose()' }, ['Start free trial']),
      ]),
    ]),
  ]),
  demo: { props: { plan: "'Team'", text: "'Everything in uispace for the whole team: every block and template, and updates for as long as you stay.'", monthly: '24', yearly: '19', features: "['All 240+ components', 'Every block and template', 'Private Figma kit', 'Priority support']" }, events: { choose: '`${e.seats} seats, ${e.yearly ? "yearly" : "monthly"}: $${e.total}/mo`' } },
})
