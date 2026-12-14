import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

// The pieces, shared by the ready-made template and the parts (PromptInputRoot,
// PromptInputTextarea, PromptInputToolbar…).
const ROOT = (children) => el('form', { 'data-slot': 'prompt-input', ref: 'root', ':data-loading': "state.loading ? '' : undefined" }, children)
const FILES = when('state.files.length > 0', el('ul', { 'data-slot': 'prompt-input-files' }, [
  each('file', 'state.files', 'file.id', el('li', { 'data-slot': 'prompt-input-chip' }, [
    el('span', {}, [text('file.name')]),
    el('button', { type: 'button', ':aria-label': "'Remove ' + file.name", '@click': 'controller.detach(file.id)' }),
  ])),
]))
const FIELD = el('textarea', { 'data-slot': 'prompt-input-field', ':placeholder': 'state.placeholder', 'aria-label': 'Message' })
const ATTACH = el('button', { type: 'button', 'data-slot': 'prompt-input-attach', 'aria-label': 'Attach files', '@click': 'controller.browse()' })
const FILE = el('input', { type: 'file', multiple: '', 'data-slot': 'prompt-input-file', tabindex: '-1' })
const MODEL = when('state.models.length > 0', el('select', { 'data-slot': 'prompt-input-model', 'aria-label': 'Model' }, [
  each('m', 'state.models', 'm.id', el('option', { ':value': 'm.id' }, [text('m.label')])),
]))
const SEND = el('button', { type: 'submit', 'data-slot': 'prompt-input-send', ':aria-label': "state.loading ? 'Stop' : 'Send'", ':disabled': '!state.loading && !state.canSend' })

export default defineComponent({
  name: 'PromptInput',
  slug: 'prompt-input',
  description: 'The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.',
  controller: { create: 'createPromptInput', from: '@uispace/core/prompt-input', types: ['PromptModel'] },
  props: [
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
    // A reply is streaming: the send button becomes Stop.
    { name: 'loading', type: 'boolean', sync: 'setLoading', optional: true },
    { name: 'models', type: 'PromptModel[]', sync: 'setModels', optional: true },
    { name: 'model', type: 'string', sync: 'setModel', optional: true },
  ],
  events: [
    { name: 'send', type: '{ text: string; model: string; files: string[] }', option: 'onSend' },
    { name: 'stop', type: '{ value: string }', option: 'onStop' },
    { name: 'valueChange', type: '{ value: string }', option: 'onValueChange' },
    { name: 'modelChange', type: '{ model: string }', option: 'onModelChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      detach: 'Take an attached file off the message: pass its id.',
      submit: 'Send the message as written.',
    },
  },
  mount: 'root',
  template: ROOT([FILES, FIELD, el('div', { 'data-slot': 'prompt-input-bar' }, [ATTACH, FILE, MODEL, SEND])]),
  parts: {
    description: 'The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.',
    example: ['Attachments', 'Textarea', { part: 'Toolbar', children: ['Attach', 'ModelSelect', 'Submit'] }],
    root: ROOT([slot('default'), FILE]),
    list: [
      { name: 'Attachments', description: 'The attached files, as chips with a remove button; hidden while there are none.', template: FILES },
      { name: 'Textarea', description: 'The message: it grows as you write; Enter sends, Shift+Enter adds a line, pasted files attach.', template: FIELD },
      { name: 'Toolbar', description: 'A row for the buttons under the message. Its children are the row.', template: el('div', { 'data-slot': 'prompt-input-bar' }, [slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Attach', description: 'A button that opens the file chooser.', template: ATTACH },
      { name: 'ModelSelect', description: 'The model picker, when `models` are given.', template: MODEL },
      { name: 'Submit', description: 'Send, or Stop while `loading`.', template: SEND },
    ],
  },
  demo: { imports: ['promptModels'], state: { loading: 'false' }, props: { models: 'promptModels', loading: 'loading' }, events: { send: '`Sent “${e.text}” to ${e.model}`', stop: "'Stopped'" }, controls: [{ label: 'Toggle streaming', set: ['loading', '!loading'] }] },
})
