import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

// The pieces, shared by the ready-made template and the parts (FileUploadRoot, FileUploadDropzone,
// FileUploadTrigger, FileUploadList).
const INPUT = el('input', { type: 'file', multiple: '', hidden: '', 'data-slot': 'file-upload-input', ':accept': 'state.accept', tabindex: '-1' })
const ROOT = (children) => el('div', { 'data-slot': 'file-upload', ref: 'root' }, children)
const TRIGGER = (label) => el('button', { type: 'button', 'data-slot': 'file-upload-browse', '@click': 'controller.browse()' }, label)
const ZONE = (children) => el('div', { 'data-slot': 'file-upload-zone', ':data-over': "state.over ? '' : undefined" }, children)
const PROMPT = [
  el('span', { 'data-slot': 'file-upload-icon', 'aria-hidden': 'true' }),
  el('p', { 'data-slot': 'file-upload-prompt' }, [el('b', {}, ['Drop files here']), el('span', {}, ['or']), TRIGGER(['browse'])]),
  el('small', {}, [text('state.hint')]),
]
const LIST = when('state.any', el('ul', { 'data-slot': 'file-upload-list', 'aria-live': 'polite' }, [
  each('f', 'state.files', 'f.id', el('li', { 'data-slot': 'file-upload-file', ':data-status': 'f.status', '--pct': 'f.pct', '--i': 'f.i' }, [
    el('span', { 'data-slot': 'file-upload-glyph', 'aria-hidden': 'true' }),
    el('span', { 'data-slot': 'file-upload-name' }, [el('b', {}, [text('f.name')]), el('small', {}, [text('f.size'), ' · ', text('f.note')])]),
    el('span', { 'data-slot': 'file-upload-bar', 'aria-hidden': 'true' }),
    el('button', { type: 'button', 'data-slot': 'file-upload-remove', 'aria-label': 'Remove', '@click': 'controller.remove(f.id)' }, ['×']),
  ])),
]))

export default defineComponent({
  name: 'FileUpload',
  slug: 'file-upload',
  description: 'A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.',
  controller: { create: 'createFileUpload', from: '@uispace/core/file-upload', types: ['SendFile'] },
  props: [
    { name: 'accept', type: 'string', sync: 'setAccept', optional: true },
    // Files larger than this are refused.
    { name: 'maxMb', type: 'number', sync: 'setMaxMb', optional: true },
    { name: 'hint', type: 'string', sync: 'setHint', optional: true },
    // Sends one file, and says how far it is. Without it files are listed, not sent.
    { name: 'send', type: 'SendFile', sync: 'setSend', optional: true },
  ],
  events: [
    { name: 'add', type: '{ file: File }', option: 'onAdd' },
    { name: 'upload', type: '{ name: string; file: File; result: unknown }', option: 'onUpload' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      remove: 'Remove a file from the list: pass its id.',
    },
  },
  mount: 'root',
  template: ROOT([ZONE([...PROMPT, INPUT]), LIST]),
  parts: {
    description: 'The file upload as parts: holds the files and their uploads, hands over each one (`add`) and reports each one sent (`upload`). Without a Dropzone, files can be dropped anywhere inside it.',
    example: [{ part: 'Dropzone', children: [{ part: 'Trigger', text: 'Choose files' }] }, 'List'],
    root: ROOT([slot('default'), INPUT]),
    list: [
      { name: 'Dropzone', description: 'The area files are dropped on; it lifts while they are dragged over. Its children replace the prompt.', template: ZONE([slot('default', undefined, PROMPT)]), slots: [{ name: 'default' }] },
      { name: 'Trigger', description: 'A button that opens the file chooser. Its children are its label.', template: TRIGGER([slot('default', undefined, ['Browse files'])]), slots: [{ name: 'default' }] },
      { name: 'List', description: 'The files, each with its progress, its status and a remove button.', template: LIST },
    ],
  },
  demo: { imports: ['pretendSend'], props: { accept: "'image/*,.pdf'", maxMb: '5', send: 'pretendSend' }, events: { upload: '`Uploaded ${e.name}`' } },
})
