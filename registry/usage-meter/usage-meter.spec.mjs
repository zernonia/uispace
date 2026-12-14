import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'UsageMeter',
  slug: 'usage-meter',
  description: 'Plan usage: a meter per limit that fills as it scrolls in, turning amber near the limit and red past it, with what is left and when it resets.',
  controller: { create: 'createUsageMeter', from: '@uispace/core/usage-meter', types: ['Usage'] },
  props: [
    { name: 'items', type: 'Usage[]', sync: 'setItems' },
    { name: 'plan', type: 'string', sync: 'setPlan', optional: true },
    { name: 'resets', type: 'string', sync: 'setResets', optional: true },
  ],
  events: [{ name: 'upgrade', type: 'Record<string, never>', option: 'onUpgrade' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      upgrade: 'Follow the Upgrade button.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'usage-meter', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'usage-meter-head' }, [el('div', {}, [el('h3', {}, [text('state.plan')]), when('state.resets', el('small', {}, [text('state.resets')]))]), when('state.warn', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.upgrade()' }, ['Upgrade']))]),
    el('ul', {}, [
      each('u', 'state.items', 'u.id', el('li', { 'data-slot': 'usage-meter-item', ':data-level': 'u.level', '--pct': 'u.pct', '--i': 'u.i' }, [
        el('div', { 'data-slot': 'usage-meter-row' }, [el('b', {}, [text('u.label')]), el('span', {}, [text('u.text')])]),
        el('div', { 'data-slot': 'usage-meter-track', role: 'meter', 'aria-valuemin': '0', ':aria-valuemax': 'u.limit', ':aria-valuenow': 'u.used', ':aria-label': 'u.label' }, [el('span', { 'data-slot': 'usage-meter-fill' })]),
        el('small', {}, [text('u.left')]),
      ])),
    ]),
  ]),
  demo: { imports: ['usage'], props: { items: 'usage', plan: "'Pro plan'", resets: "'Resets in 9 days'" }, events: { upgrade: "'Upgrade clicked'" } },
})
