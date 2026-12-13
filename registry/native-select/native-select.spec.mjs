import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'NativeSelect',
  slug: 'native-select',
  description: "The platform's own select, styled to match: best for forms and phones.",
  controller: { create: 'createNativeSelect', from: '@uispace/core/native-select', types: ['SelectOption'] },
  props: [
    { name: 'options', type: 'SelectOption[]', sync: 'setItems' },
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string }', option: 'onChange' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'native-select', ref: 'root' }, [
    el('select', { 'data-slot': 'native-select-field', ':aria-label': "state.placeholder ?? 'Choose'" }, [
      when('state.placeholder', el('option', { value: '', disabled: '' }, [text('state.placeholder')])),
      each('option', 'state.options', 'option.value', el('option', { ':value': 'option.value', ':disabled': 'option.disabled' }, [text('option.label')])),
    ]),
  ]),
  demo: { scene: { class: 'scene-field', before: '<small class="scene-eyebrow">New project</small><b>Which framework do you use?</b>', after: '<p class="scene-hint">We copy the components in that framework’s idiom.</p>' }, imports: ['selectOptions'], props: { options: 'selectOptions', placeholder: "'Framework'" }, events: { valueChange: '`Picked ${e.value}`' } },
})
