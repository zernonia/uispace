import { defineComponent, el, text, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'NumberScrubber',
  slug: 'number-scrubber',
  description: 'A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.',
  controller: { create: 'createNumberScrubber', from: '@uispace/core/number-scrubber', types: [] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue', optional: true },
    { name: 'min', type: 'number', sync: 'setMin', optional: true },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
    { name: 'step', type: 'number', sync: 'setStep', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'unit', type: 'string', sync: 'setUnit', optional: true },
    { name: 'ruler', type: 'boolean', sync: 'setRuler', optional: true },
    { name: 'disabled', type: 'boolean', sync: 'setDisabled', optional: true },
  ],
  events: [
    { name: 'valueChange', type: '{ value: number }', option: 'onValueChange' },
    { name: 'commit', type: '{ value: number }', option: 'onCommit' },
  ],
  // Anything here can read --value: it is set on the root as the number moves.
  slots: [{ name: 'default' }],
  agent: { actions: { set: 'Set the number.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'number-scrubber', ref: 'root', ':data-disabled': "state.disabled ? '' : undefined", ':data-ruler': "state.ruler ? '' : undefined" }, [
    slot('default'),
    when('state.ruler', el('div', { 'data-slot': 'number-scrubber-ruler', 'aria-hidden': 'true' }, [el('i', { 'data-slot': 'number-scrubber-marks' }), el('i', { 'data-slot': 'number-scrubber-needle' })])),
    el('label', { 'data-slot': 'number-scrubber-field' }, [
      el('span', { 'data-slot': 'number-scrubber-label' }, [text('state.label')]),
      el('input', { 'data-slot': 'number-scrubber-input', type: 'text', inputmode: 'decimal', autocomplete: 'off', role: 'spinbutton', ':aria-valuenow': 'state.value', ':aria-valuemin': 'state.min', ':aria-valuemax': 'state.max', ':aria-valuetext': 'state.said', ':disabled': 'state.disabled' }),
    ]),
  ]),
  demo: {
    state: { turn: '-6' },
    props: { value: 'turn', min: '-45', max: '45', label: "'Straighten'", unit: "'°'", ruler: 'true' },
    sets: { valueChange: ['turn', 'e.value'] },
    events: { commit: '`${e.value}°`' },
    content: '<div class="straighten" role="img" aria-label="A lighthouse coast, being straightened"><i></i></div>',
  },
})
