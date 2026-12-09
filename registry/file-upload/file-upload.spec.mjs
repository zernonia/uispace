import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FileUpload',
  slug: 'file-upload',
  description: 'A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file uploads with its own progress bar and ends in a tick.',
  controller: { create: 'createFileUpload', from: '@uiverse/core/file-upload', types: [] },
  props: [
    { name: 'accept', type: 'string', sync: 'setAccept', optional: true },
    // Files larger than this are refused.
    { name: 'maxMb', type: 'number', sync: 'setMaxMb', optional: true },
    { name: 'hint', type: 'string', sync: 'setHint', optional: true },
  ],
  events: [{ name: 'upload', type: '{ name: string }', option: 'onUpload' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'file-upload', ref: 'root' }, [
    el('div', { 'data-slot': 'file-upload-zone', ':data-over': "state.over ? '' : undefined" }, [
      el('span', { 'data-slot': 'file-upload-icon', 'aria-hidden': 'true' }),
      el('p', { 'data-slot': 'file-upload-prompt' }, [el('b', {}, ['Drop files here']), el('span', {}, ['or']), el('button', { type: 'button', 'data-slot': 'file-upload-browse', '@click': 'controller.browse()' }, ['browse'])]),
      el('small', {}, [text('state.hint')]),
      el('input', { type: 'file', multiple: '', hidden: '', 'data-slot': 'file-upload-input', ':accept': 'state.accept', tabindex: '-1' }),
    ]),
    when('state.any', el('ul', { 'data-slot': 'file-upload-list', 'aria-live': 'polite' }, [
      each('f', 'state.files', 'f.id', el('li', { 'data-slot': 'file-upload-file', ':data-status': 'f.status', '--pct': 'f.pct', '--i': 'f.i' }, [
        el('span', { 'data-slot': 'file-upload-glyph', 'aria-hidden': 'true' }),
        el('span', { 'data-slot': 'file-upload-name' }, [el('b', {}, [text('f.name')]), el('small', {}, [text('f.size'), ' · ', text('f.note')])]),
        el('span', { 'data-slot': 'file-upload-bar', 'aria-hidden': 'true' }),
        el('button', { type: 'button', 'data-slot': 'file-upload-remove', 'aria-label': 'Remove', '@click': 'controller.remove(f.id)' }, ['×']),
      ])),
    ])),
  ]),
  demo: { props: { accept: "'image/*,.pdf'", maxMb: '5' }, events: { upload: '`Uploaded ${e.name}`' } },
})
