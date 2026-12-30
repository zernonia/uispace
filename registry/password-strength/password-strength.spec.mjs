import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'PasswordStrength',
  slug: 'password-strength',
  description: 'A new-password field scored as it is typed: a four-part meter fills and changes colour, and each rule ticks off once met.',
  controller: { create: 'createPasswordStrength', from: '@uispace/core/password-strength', types: [] },
  props: [
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'minLength', type: 'number', sync: 'setMinLength', optional: true },
  ],
  events: [{ name: 'score', type: '{ score: number; strong: boolean; value: string }', option: 'onScore' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      reveal: 'Show or hide the password.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'password-strength', ref: 'root', ':data-score': 'state.score' }, [
    el('label', { 'data-slot': 'password-strength-label' }, [
      text('state.label'),
      el('span', { 'data-slot': 'password-strength-field' }, [
        el('input', { 'data-slot': 'password-strength-input', ':type': 'state.type', autocomplete: 'new-password' }),
        el('button', { type: 'button', 'data-slot': 'password-strength-reveal', ':aria-label': 'state.toggle', ':aria-pressed': "state.shown ? 'true' : 'false'", '@click': 'controller.reveal()' }),
      ]),
    ]),
    el('div', { 'data-slot': 'password-strength-meter', 'aria-hidden': 'true' }, [each('s', 'state.segments', 's.id', el('i', { ':data-on': "s.on ? '' : undefined" }))]),
    el('p', { 'data-slot': 'password-strength-word', 'aria-live': 'polite' }, [text('state.word')]),
    el('ul', { 'data-slot': 'password-strength-rules' }, [
      each('r', 'state.rules', 'r.id', el('li', { ':data-met': "r.met ? '' : undefined", '--i': 'r.i' }, [text('r.text')])),
    ]),
  ]),
  demo: { events: { score: "e.strong ? 'Strong password' : `Score ${e.score} of 4`" } },
})
