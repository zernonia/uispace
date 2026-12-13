import { defineComponent, el, text, when } from '../spec.mjs'

export default defineComponent({
  name: 'Editable',
  slug: 'editable',
  description: 'Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.',
  controller: { create: 'createEditable', from: '@uispace/core/editable', types: [] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue' },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: string }', option: 'onValueChange' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'editable', ref: 'root', ':data-editing': "state.editing ? '' : undefined" }, [
    when('state.editing',
      el('input', { 'data-slot': 'editable-input', ':aria-label': 'state.placeholder' }),
      el('button', { type: 'button', 'data-slot': 'editable-preview', ':data-placeholder': "state.value ? undefined : ''", '@click': 'controller.edit()' }, [
        text('state.value || state.placeholder'),
        el('span', { 'data-slot': 'editable-icon', 'aria-hidden': 'true' }),
      ])),
  ]),
  demo: { scene: { class: 'scene-field', before: '<small class="scene-eyebrow">Project name</small>', after: '<p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>' }, props: { value: "'Untitled project'" }, events: { valueChange: '`Renamed to “${e.value}”`' } },
})
