import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'CreditCard',
  slug: 'credit-card',
  description: 'A card preview that tilts toward the pointer with a sheen, shows the brand, and flips to show the security code.',
  controller: { create: 'createCreditCard', from: '@uispace/core/credit-card', types: [] },
  props: [
    { name: 'number', type: 'string', sync: 'setNumber', optional: true },
    { name: 'name', type: 'string', sync: 'setName', optional: true },
    { name: 'expiry', type: 'string', sync: 'setExpiry', optional: true },
    { name: 'cvc', type: 'string', sync: 'setCvc', optional: true },
    { name: 'flipped', type: 'boolean', sync: 'setFlipped', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      flip: 'Turn the card over, to the security code or back.',
    },
    // Never read out to an agent.
    secret: ['number', 'expiry', 'cvc'],
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'credit-card', ref: 'root', ':data-flipped': "state.flipped ? '' : undefined", ':data-brand': 'state.brand' }, [
    el('div', { 'data-slot': 'credit-card-inner' }, [
      el('div', { 'data-slot': 'credit-card-front', ':aria-hidden': "state.flipped ? 'true' : 'false'" }, [
        el('span', { 'data-slot': 'credit-card-chip', 'aria-hidden': 'true' }),
        el('span', { 'data-slot': 'credit-card-brand' }, [text('state.brand')]),
        el('span', { 'data-slot': 'credit-card-number' }, [text('state.number')]),
        el('div', { 'data-slot': 'credit-card-row' }, [
          el('span', { 'data-slot': 'credit-card-name' }, [text('state.name')]),
          el('span', { 'data-slot': 'credit-card-expiry' }, [text('state.expiry')]),
        ]),
        el('span', { 'data-slot': 'credit-card-glare', 'aria-hidden': 'true' }),
      ]),
      el('div', { 'data-slot': 'credit-card-back', ':aria-hidden': "state.flipped ? 'false' : 'true'" }, [
        el('span', { 'data-slot': 'credit-card-stripe', 'aria-hidden': 'true' }),
        el('div', { 'data-slot': 'credit-card-signature' }, [el('span', { 'data-slot': 'credit-card-cvc' }, [text('state.cvc')])]),
      ]),
    ]),
    el('button', { type: 'button', 'data-slot': 'credit-card-flip', '@click': 'controller.flip()' }, [text("state.flipped ? 'Show front' : 'Show back'")]),
  ]),
  demo: { props: { number: "'4242 4242 4242 4242'", name: "'Zernonia'", expiry: "'12/29'", cvc: "'314'" } },
})
