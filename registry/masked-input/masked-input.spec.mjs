import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'MaskedInput',
  slug: 'masked-input',
  description: 'A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.',
  controller: { create: 'createMaskedInput', from: '@uispace/core/masked-input', types: ['MaskPreset'] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    // # a digit, A a letter, * either; the rest is written for you.
    { name: 'mask', type: 'string', sync: 'setMask', optional: true },
    { name: 'preset', type: 'MaskPreset', sync: 'setPreset', optional: true },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'locale', type: 'string', sync: 'setLocale', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string; raw: string; complete: boolean }', option: 'onValueChange' }],
  slots: [],
  agent: { actions: [] },
  mount: 'root',
  template: el('div', { 'data-slot': 'masked-input', ref: 'root', ':data-complete': "state.complete ? '' : undefined" }, [
    when('state.before', el('span', { 'data-slot': 'masked-input-unit', 'aria-hidden': 'true' }, [text('state.before')])),
    el('div', { 'data-slot': 'masked-input-box' }, [
      el('span', { 'data-slot': 'masked-input-ghost', 'aria-hidden': 'true' }, [el('i', {}, [text('state.value')]), text('state.rest')]),
      el('input', { 'data-slot': 'masked-input-field', type: 'text', ':inputmode': 'state.mode', ':autocomplete': 'state.auto', ':placeholder': 'state.hint', ':aria-label': 'state.label' }),
    ]),
    when('state.after', el('span', { 'data-slot': 'masked-input-unit', 'aria-hidden': 'true' }, [text('state.after')])),
    el('span', { 'data-slot': 'masked-input-done', 'aria-hidden': 'true' }),
  ]),
  demo: {
    scene: { class: 'scene-field', before: '<b>Card number</b>', after: '<span class="scene-hint">Type or paste it any way you like. Edit the middle: the caret stays put.</span>' },
    state: { typed: "'4242 4242 42'" },
    props: { value: 'typed', preset: "'card'", label: "'Card number'" },
    sets: { valueChange: ['typed', 'e.value'] },
    events: { valueChange: '`${e.raw.length} digits${e.complete ? ", complete" : ""}`' },
  },
})
