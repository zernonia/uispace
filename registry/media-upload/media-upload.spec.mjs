import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'
import PhotoEditor from '../photo-editor/photo-editor.spec.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'media-upload-button', ':aria-label': label, '@click': click, ...extra }, [icon])

export default defineComponent({
  name: 'MediaUpload',
  slug: 'media-upload',
  description: 'Drop, paste or choose photos, films and papers. Each one shows at once, is checked and made smaller, goes up a few at a time, and can be put in order, edited, stopped or tried again.',
  controller: { create: 'createMediaUpload', from: '@uispace/core/media-upload', types: ['MediaFile', 'SendFile'] },
  props: [
    { name: 'files', type: 'MediaFile[]', sync: 'setFiles', optional: true },
    // Sends one file to your server. Without it the files wait in a form.
    { name: 'send', type: 'SendFile', sync: 'setSend', optional: true },
    { name: 'accept', type: 'string', sync: 'setAccept', optional: true },
    { name: 'maxMb', type: 'number', sync: 'setMaxMb', optional: true },
    { name: 'maxFiles', type: 'number', sync: 'setMaxFiles', optional: true },
    { name: 'minSide', type: 'number', sync: 'setMinSide', optional: true },
    { name: 'shrinkTo', type: 'number', sync: 'setShrinkTo', optional: true },
    { name: 'layout', type: "'grid' | 'list'", sync: 'setLayout', optional: true },
    { name: 'editable', type: 'boolean', sync: 'setEditable', optional: true },
    { name: 'manual', type: 'boolean', sync: 'setManual', optional: true },
    { name: 'name', type: 'string', sync: 'setName', optional: true },
    { name: 'prompt', type: 'string', sync: 'setPrompt', optional: true },
    { name: 'hint', type: 'string', sync: 'setHint', optional: true },
  ],
  events: [
    { name: 'filesChange', type: '{ files: MediaFile[] }', option: 'onChange' },
    { name: 'uploaded', type: '{ file: MediaFile; result: unknown }', option: 'onUploaded' },
  ],
  slots: [],
  agent: { actions: { start: 'Send the files that are waiting.', remove: 'Take a file out: pass its id.', retry: 'Try a file that failed again: pass its id.', edit: 'Open a photo in the editor: pass its id.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'media-upload', ref: 'root', ':aria-label': 'state.prompt', ':data-layout': 'state.layout', ':data-over': "state.over ? '' : undefined", ':data-near': "state.near ? '' : undefined", ':data-some': "state.some ? '' : undefined", ':data-one': "state.many ? undefined : ''" }, [
    el('input', { type: 'file', 'data-slot': 'media-upload-input', ':accept': 'state.accept || undefined', ':multiple': 'state.many', tabindex: '-1', 'aria-hidden': 'true' }),
    when('state.field', el('input', { type: 'file', 'data-slot': 'media-upload-value', ':name': 'state.field', ':multiple': 'state.many', tabindex: '-1', 'aria-hidden': 'true' })),
    when('!state.full', el('button', { type: 'button', 'data-slot': 'media-upload-browse', '@click': 'controller.browse()' }, [
      el('span', { 'data-slot': 'media-upload-pile', 'aria-hidden': 'true' }, [el('i', {}), el('i', {}), el('i', {}, [icons.upload()])]),
      el('span', { 'data-slot': 'media-upload-words' }, [el('b', {}, [text('state.prompt')]), el('small', {}, [text('state.hint')])]),
      el('span', { 'data-slot': 'media-upload-choose', 'aria-hidden': 'true' }, ['Choose']),
    ])),
    when('state.some', el('ol', { 'data-slot': 'media-upload-files' }, [
      each('f', 'state.files', 'f.id', el('li', { 'data-slot': 'media-upload-item', ':data-id': 'f.id', ':data-held': "f.held ? '' : undefined" }, [
        el('div', { 'data-slot': 'media-upload-card', tabindex: '0', role: 'group', ':aria-label': 'f.said', ':data-status': 'f.status', ':data-movable': "f.movable ? '' : undefined", '--p': 'f.p' }, [
          el('div', { 'data-slot': 'media-upload-picture' }, [
            when('f.photo', el('img', { ':src': 'f.url', alt: '', draggable: 'false', decoding: 'async' })),
            when('f.film', el('video', { ':src': 'f.url', preload: 'metadata', 'aria-hidden': 'true' })),
            when('!f.photo && !f.film', el('span', { 'data-slot': 'media-upload-paper' }, [text('f.kind')])),
            when('f.film', el('i', { 'data-slot': 'media-upload-film', 'aria-hidden': 'true' }, [icons.play()])),
            when('f.busy', el('svg', { 'data-slot': 'media-upload-ring', viewBox: '0 0 36 36', 'aria-hidden': 'true' }, [el('circle', { cx: '18', cy: '18', r: '14' }), el('circle', { cx: '18', cy: '18', r: '14', pathLength: '1' })])),
            when("f.status === 'done'", el('i', { 'data-slot': 'media-upload-tick', 'aria-hidden': 'true' }, [icons.tick()])),
          ]),
          el('div', { 'data-slot': 'media-upload-about' }, [el('b', {}, [text('f.name')]), el('small', {}, [text('f.note')])]),
          el('div', { 'data-slot': 'media-upload-actions' }, [
            when('f.canRetry', btn('f.retryLabel', icons.reset(), 'controller.retry(f.id)')),
            when('f.canEdit', btn('f.editLabel', icons.pen(), 'controller.edit(f.id)')),
            btn('f.removeLabel', icons.close(), 'controller.remove(f.id)'),
          ]),
        ]),
      ])),
    ])),
    when('state.start', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.start()' }, [text('state.start')])),
    el('span', { 'data-slot': 'sr-only', role: 'status' }, [text('state.said')]),
    when('state.editing', el('div', { 'data-slot': 'media-upload-editor', 'data-us': '', role: 'dialog', 'aria-modal': 'true', ':aria-label': 'state.editLabel' }, [
      use(PhotoEditor, { ':image': 'state.editUrl', ':alt': 'state.editName', ':closable': 'true', ':maxSize': 'state.editSize', doneLabel: 'Use it', '@save': 'controller.edited($event)', '@dismiss': 'controller.closeEditor()' }),
    ])),
  ]),
  demo: {
    imports: ['listingPhotos', 'pretendSend'],
    props: { files: 'listingPhotos', send: 'pretendSend', accept: "'image/*,video/*,.pdf'", maxMb: '20', shrinkTo: '2400', editable: 'true', prompt: "'Drop photos of the boat'" },
    events: { uploaded: '`${e.file.name} is up`' },
  },
})
