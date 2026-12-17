import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'SettingsBilling',
  slug: 'settings-billing',
  block: 'Settings',
  description: 'Billing settings: the current plan with a switcher whose highlight slides across the plans, the card on file, and invoices to download.',
  controller: { create: 'createSettingsBilling', from: '@uispace/core/blocks/settings-billing', types: ['BillingPlan', 'Invoice'] },
  props: [
    { name: 'plans', type: 'BillingPlan[]', sync: 'setPlans' },
    { name: 'plan', type: 'string', sync: 'setPlan' },
    { name: 'card', type: '{ brand: string; last4: string; expires: string }', sync: 'setCard', optional: true },
    { name: 'invoices', type: 'Invoice[]', sync: 'setInvoices' },
    { name: 'renews', type: 'string', sync: 'setRenews', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
  ],
  events: [
    { name: 'changePlan', type: '{ id: string }', option: 'onChangePlan' },
    { name: 'download', type: '{ id: string }', option: 'onDownload' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      change: 'Open the plan switcher.',
      pick: 'Choose a plan in the switcher: pass its id.',
      confirm: 'Change the subscription to the chosen plan.',
      download: 'Download an invoice: pass its id.',
    },
    // A person approves these first.
    confirm: { confirm: 'Change the subscription to the chosen plan.' },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'settings-billing', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('div', { 'data-slot': 'settings-billing-grid' }, [
      el('div', { 'data-slot': 'settings-billing-plan', ':data-changing': "state.changing ? '' : undefined" }, [
        el('div', { 'data-slot': 'settings-billing-current' }, [
          el('span', {}, [el('small', {}, ['Current plan']), el('b', {}, [text('state.name')]), el('small', {}, [text('state.price'), ' per month', when('state.renews', el('span', {}, [' · renews ', text('state.renews')]))])]),
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':aria-expanded': "state.changing ? 'true' : 'false'", '@click': 'controller.change()' }, [when('state.changing', el('span', {}, ['Cancel']), el('span', {}, ['Change plan']))]),
        ]),
        when('state.changing', el('div', { 'data-slot': 'settings-billing-choose' }, [
          prim('RadioGroup', { 'data-part': 'settings-billing-plans', 'data-variant': 'tiles', ':value': "state.planPick", '@valueChange': "controller.pick($value)", 'aria-label': 'Plan', '--at': 'state.at', '--n': 'state.count' }, [
            el('span', { 'data-slot': 'settings-billing-glow', 'aria-hidden': 'true' }),
            each('x', 'state.plans', 'x.id', prim('Radio', { ':value': "x.id" }, [
              el('b', {}, [text('x.name')]), el('span', {}, [text('x.money'), el('small', {}, ['/mo'])]), el('small', {}, [text('x.text')]), when('x.current', el('em', {}, ['Current'])),
            ])),
          ]),
          el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.same', '@click': 'controller.confirm()' }, ['Switch plan']),
        ])),
      ]),
      each('c', 'state.card', 'c.id', el('div', { 'data-slot': 'settings-billing-card' }, [
        el('small', {}, ['Payment method']),
        el('div', { 'data-slot': 'settings-billing-cc', ':data-brand': 'c.brandId' }, [el('i', { 'aria-hidden': 'true' }), el('b', {}, [text('c.brand'), ' ending ', text('c.last4')]), el('small', {}, ['Expires ', text('c.expires')])]),
      ])),
      el('div', { 'data-slot': 'settings-billing-invoices' }, [
        el('h3', {}, ['Invoices']),
        el('ul', {}, [
          each('v', 'state.invoices', 'v.id', el('li', { '--i': 'v.i' }, [
            el('span', {}, [text('v.date')]),
            el('span', { 'data-slot': 'settings-billing-status', ':data-due': "v.due ? '' : undefined" }, [text('v.word')]),
            el('b', {}, [text('v.money')]),
            el('button', { type: 'button', 'data-slot': 'settings-billing-download', ':aria-label': 'v.label', '@click': 'controller.download(v.id)' }),
          ])),
        ]),
      ]),
    ]),
  ]),
  demo: { imports: ['billingPlans', 'invoices'], props: { plans: 'billingPlans', plan: "'pro'", card: "{ brand: 'Visa', last4: '4417', expires: '08/28' }", invoices: 'invoices', renews: "'Jan 9, 2027'" }, events: { changePlan: '`Switched to ${e.id}`', download: '`Downloading ${e.id}`' } },
})
