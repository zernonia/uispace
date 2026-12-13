import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'InputGroup',
  slug: 'input-group',
  description: 'A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.',
  controller: { create: 'createInputGroup', from: '@uispace/core/input-group', types: [] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    { name: 'type', type: 'string', sync: 'setType', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string }', option: 'onValueChange' }],
  slots: [{ name: 'prefix' }, { name: 'suffix' }],
  mount: 'root',
  template: el('label', { 'data-slot': 'input-group', ref: 'root' }, [
    el('span', { 'data-slot': 'input-group-addon', 'data-side': 'start' }, [slot('prefix', null)]),
    el('input', { 'data-slot': 'input', ':type': 'state.type', ':placeholder': 'state.placeholder' }),
    el('span', { 'data-slot': 'input-group-addon', 'data-side': 'end' }, [slot('suffix', null)]),
  ]),
  demo: { scene: { class: 'scene-field', before: '<small class="scene-eyebrow">Your site address</small>', after: '<p class="scene-hint">Lowercase letters, numbers and dashes. You can add your own domain later.</p>' },
    props: { placeholder: "'my-site'" },
    slots: { prefix: '<span>https://</span>', suffix: '<span>.uispace.dev</span>' },
    events: { valueChange: '`Address: ${e.value}`' },
  },
})
