import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PromptInput',
  slug: 'prompt-input',
  description: 'The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.',
  controller: { create: 'createPromptInput', from: '@uiverse/core/prompt-input', types: ['PromptModel'] },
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
  mount: 'root',
  template: el('form', { 'data-slot': 'prompt-input', ref: 'root', ':data-loading': "state.loading ? '' : undefined" }, [
    when('state.files.length > 0', el('ul', { 'data-slot': 'prompt-input-files' }, [
      each('file', 'state.files', 'file.id', el('li', { 'data-slot': 'prompt-input-chip' }, [
        el('span', {}, [text('file.name')]),
        el('button', { type: 'button', ':aria-label': "'Remove ' + file.name", '@click': 'controller.detach(file.id)' }),
      ])),
    ])),
    el('textarea', { 'data-slot': 'prompt-input-field', ':placeholder': 'state.placeholder', 'aria-label': 'Message' }),
    el('div', { 'data-slot': 'prompt-input-bar' }, [
      el('button', { type: 'button', 'data-slot': 'prompt-input-attach', 'aria-label': 'Attach files', '@click': 'controller.browse()' }),
      el('input', { type: 'file', multiple: '', 'data-slot': 'prompt-input-file', tabindex: '-1' }),
      when('state.models.length > 0', el('select', { 'data-slot': 'prompt-input-model', 'aria-label': 'Model' }, [
        each('m', 'state.models', 'm.id', el('option', { ':value': 'm.id' }, [text('m.label')])),
      ])),
      el('button', { type: 'submit', 'data-slot': 'prompt-input-send', ':aria-label': "state.loading ? 'Stop' : 'Send'", ':disabled': '!state.loading && !state.canSend' }),
    ]),
  ]),
  demo: { imports: ['promptModels'], state: { loading: 'false' }, props: { models: 'promptModels', loading: 'loading' }, events: { send: '`Sent “${e.text}” to ${e.model}`', stop: "'Stopped'" }, controls: [{ label: 'Toggle streaming', set: ['loading', '!loading'] }] },
})
