import { defineComponent, el, text, when, slot } from '../spec.mjs'

// The pieces, shared by the ready-made template and the parts (EditableRoot, EditablePreview,
// EditableInput, EditableEdit, EditableSubmit, EditableCancel).
const ROOT = (children) => el('div', { 'data-slot': 'editable', ref: 'root', ':data-editing': "state.editing ? '' : undefined" }, children)
const INPUT = el('input', { 'data-slot': 'editable-input', ':aria-label': 'state.placeholder' })
const PREVIEW = (content) => el('button', { type: 'button', 'data-slot': 'editable-preview', ':data-placeholder': "state.value ? undefined : ''", '@click': 'controller.edit()' }, [
  ...content,
  el('span', { 'data-slot': 'editable-icon', 'aria-hidden': 'true' }),
])
const TEXT = [text('state.value || state.placeholder')]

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
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      edit: 'Turn the text into a field.',
      submit: 'Save what is in the field.',
      cancel: 'Put the text back as it was.',
    },
  },
  mount: 'root',
  template: ROOT([when('state.editing', INPUT, PREVIEW(TEXT))]),
  parts: {
    description: 'The editable as parts: holds the value and reports a saved change (`valueChange`). Put a Preview and an Input inside, and buttons if you want them.',
    example: ['Preview', 'Input', 'Edit', 'Submit', 'Cancel'],
    root: ROOT([slot('default')]),
    list: [
      { name: 'Preview', description: 'The text, shown until it is edited; a click edits it. Its children replace the text.', template: when('!state.editing', PREVIEW([slot('default', undefined, TEXT)])), slots: [{ name: 'default' }] },
      { name: 'Input', description: 'The field, while editing: Enter or leaving saves, Escape cancels.', template: when('state.editing', INPUT) },
      { name: 'Edit', description: 'A button that starts editing, shown while not editing. Its children are its label.', template: when('!state.editing', el('button', { type: 'button', 'data-slot': 'editable-edit', '@click': 'controller.edit()' }, [slot('default', undefined, ['Edit'])])), slots: [{ name: 'default' }] },
      { name: 'Submit', description: 'A button that saves, shown while editing.', template: when('state.editing', el('button', { type: 'button', 'data-slot': 'editable-submit', '@click': 'controller.submit()' }, [slot('default', undefined, ['Save'])])), slots: [{ name: 'default' }] },
      { name: 'Cancel', description: 'A button that puts the text back, shown while editing.', template: when('state.editing', el('button', { type: 'button', 'data-slot': 'editable-cancel', '@click': 'controller.cancel()' }, [slot('default', undefined, ['Cancel'])])), slots: [{ name: 'default' }] },
    ],
  },
  demo: { scene: { class: 'scene-field', before: '<img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><small class="scene-eyebrow">Album name</small>', after: '<p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>' }, props: { value: "'Lavender, July'" }, events: { valueChange: '`Renamed to “${e.value}”`' } },
})
