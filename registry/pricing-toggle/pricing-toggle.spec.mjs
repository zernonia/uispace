import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PricingToggle',
  slug: 'pricing-toggle',
  block: 'Pricing',
  description: 'Pricing plans with a monthly / yearly switch: the pill slides, prices count to their new amounts and the featured plan stands forward.',
  controller: { create: 'createPricingToggle', from: '@uispace/core/blocks/pricing-toggle', types: ['Plan'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'plans', type: 'Plan[]', sync: 'setPlans' },
    { name: 'yearly', type: 'boolean', sync: 'setYearly', optional: true },
    // An ISO currency code for the prices.
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [{ name: 'select', type: '{ plan: string; yearly: boolean }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Switch between monthly and yearly: pass true for yearly, false for monthly, nothing to switch.',
      choose: 'Choose a plan: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'pricing-toggle', 'data-block': '', ref: 'root' }, [
    el('header', { 'data-slot': 'block-head' }, [
      el('h2', {}, [text('state.title')]),
      el('p', {}, [text('state.subtitle')]),
    ]),
    el('div', { 'data-slot': 'pricing-toggle-switch', role: 'radiogroup', 'aria-label': 'Billing period', ':data-yearly': "state.yearly ? '' : undefined" }, [
      el('span', { 'data-slot': 'pricing-toggle-pill', 'aria-hidden': 'true' }),
      el('button', { type: 'button', role: 'radio', ':aria-checked': "state.yearly ? 'false' : 'true'", '@click': 'controller.toggle(false)' }, ['Monthly']),
      el('button', { type: 'button', role: 'radio', ':aria-checked': "state.yearly ? 'true' : 'false'", '@click': 'controller.toggle(true)' }, ['Yearly', el('i', {}, ['−20%'])]),
    ]),
    el('div', { 'data-slot': 'pricing-toggle-plans' }, [
      each('c', 'state.cards', 'c.id', el('article', { 'data-slot': 'pricing-toggle-plan', ':data-featured': "c.featured ? '' : undefined" }, [
        when('c.featured', el('span', { 'data-slot': 'pricing-toggle-flag' }, ['Most popular'])),
        el('h3', {}, [text('c.name')]),
        el('p', { 'data-slot': 'pricing-toggle-blurb' }, [text('c.blurb')]),
        el('p', { 'data-slot': 'pricing-toggle-price' }, [el('strong', {}, [text('c.price')]), el('span', {}, [text('c.per')])]),
        el('button', { type: 'button', 'data-slot': 'button', ':data-variant': "c.featured ? 'solid' : 'outline'", '@click': 'controller.choose(c.id)' }, [text('c.cta')]),
        el('ul', {}, [each('f', 'c.features', 'f.id', el('li', {}, [text('f.text')]))]),
      ])),
    ]),
  ]),
  demo: { imports: ['plans'], props: { title: "'Simple pricing'", subtitle: "'Start free. Upgrade when your team grows.'", plans: 'plans' }, events: { select: '`Chose ${e.plan}, ${e.yearly ? "yearly" : "monthly"}`' } },
})
