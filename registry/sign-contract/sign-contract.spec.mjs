import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Status from '../status/status.spec.mjs'
import Steps from '../steps/steps.spec.mjs'
import SignaturePad from '../signature-pad/signature-pad.spec.mjs'

export default defineComponent({
  name: 'SignContract',
  slug: 'sign-contract',
  block: 'Forms',
  description: 'Sign a contract: read the terms, sign the pad (Sign waits for a signature) and it is marked signed.',
  controller: { create: 'createSignContract', from: '@uispace/core/blocks/sign-contract', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'terms', type: 'string[]', sync: 'setTerms', optional: true },
    { name: 'signer', type: 'string', sync: 'setSigner', optional: true },
  ],
  events: [
    { name: 'sign', type: '{ name: string; signature: string }', option: 'onSign' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      sign: 'Sign the contract with the signature on the pad.',
    },
    // A person approves these first.
    confirm: { sign: 'Sign the contract with the signature on the pad.' },
  },
  mount: 'root',
  template: section('sign-contract', [
    head(),
    el('article', { 'data-slot': 'sign-contract-card' }, [
      el('header', {}, [el('h3', {}, [text('state.title')]), use(Status, { ':status': 'state.status', ':label': 'state.statusLabel' })]),
      use(Steps, { ':items': 'state.steps', ':current': 'state.current' }),
      el('ol', { 'data-slot': 'sign-contract-terms' }, [each('t', 'state.terms', 't.id', el('li', {}, [text('t.t')]))]),
      el('div', { 'data-slot': 'sign-contract-pad', ':data-signed': "state.signed ? '' : undefined" }, [use(SignaturePad, { '@change': 'controller.drawn($event.empty, $event.dataUrl)' }), el('small', {}, ['Sign as ', text('state.signer')])]),
      el('div', { 'data-slot': 'block-actions' }, [el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': '!state.canSign', '@click': 'controller.sign()' }, [text("state.signed ? 'Signed' : 'Sign'")])]),
    ]),
  ]),
  demo: { imports: ['contractTerms'], props: { heading: "'One signature away'", subheading: "''", title: "'Contractor agreement — Northwind'", terms: 'contractTerms' }, events: { sign: '`Signed by ${e.name}`' } },
})
