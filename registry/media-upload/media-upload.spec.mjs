import { defineComponent, el, text, each, when, use, prim } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'
import PhotoEditor from '../photo-editor/photo-editor.spec.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'media-upload-button', ':aria-label': label, ':title': label, '@click': click, ...extra }, [icon])
const source = (word, icon, click) => el('button', { type: 'button', 'data-slot': 'media-upload-source', ':disabled': 'state.disabled', '@click': click }, [icon, el('span', {}, [text(`state.words.${word}`)])])
const cutEnd = (at, word) => el('button', { type: 'button', 'data-cut': at, role: 'slider', ':aria-label': `state.words.${word}`, ':aria-valuenow': `f.${at}Now`, 'aria-valuemin': '0', ':aria-valuemax': 'f.all', ':aria-valuetext': 'f.trimTime' })
const player = [
  btn('f.playLabel', el('span', {}, [when('f.playing', icons.pause()), when('!f.playing', icons.play())]), 'controller.play(f.id)', { 'data-play': '' }),
  el('input', { type: 'range', 'data-slot': 'media-upload-seek', min: '0', max: '1000', step: '1', ':aria-label': 'f.seekLabel' }),
  el('span', { 'data-slot': 'media-upload-time', 'aria-hidden': 'true', ':data-length': 'f.length' }),
  when('f.film', btn('f.muteLabel', el('span', {}, [when('f.loud', icons.sound()), when('!f.loud', icons.quiet())]), 'controller.mute(f.id)')),
]

export default defineComponent({
  name: 'MediaUpload',
  slug: 'media-upload',
  description: 'Files from anywhere: dropped, pasted, a folder, a link, the camera, the microphone, the screen. Photos, films and sound show and play at once, are checked and made ready, and go up in pieces that survive a lost connection.',
  controller: { create: 'createMediaUpload', from: '@uispace/core/media-upload', types: ['MediaFile', 'SendFile', 'MediaLimits', 'MediaImages', 'MediaSource', 'MediaWords', 'MediaCheck', 'MediaTransform', 'MediaUnsend', 'MediaRename', 'MediaPoster'] },
  props: [
    { name: 'files', type: 'MediaFile[]', sync: 'setFiles', optional: true },
    // Sends one file to your server. Without it the files wait in a form.
    { name: 'send', type: 'SendFile', sync: 'setSend', optional: true },
    { name: 'unsend', type: 'MediaUnsend', sync: 'setUnsend', optional: true },
    { name: 'accept', type: 'string', sync: 'setAccept', optional: true },
    { name: 'maxMb', type: 'number', sync: 'setMaxMb', optional: true },
    { name: 'maxFiles', type: 'number', sync: 'setMaxFiles', optional: true },
    { name: 'limits', type: 'MediaLimits', sync: 'setLimits', optional: true },
    { name: 'check', type: 'MediaCheck', sync: 'setCheck', optional: true },
    // What happens to photos before they go: size, shape, kind, quality.
    { name: 'images', type: 'MediaImages', sync: 'setImages', optional: true },
    { name: 'transform', type: 'MediaTransform', sync: 'setTransform', optional: true },
    { name: 'rename', type: 'MediaRename', sync: 'setRename', optional: true },
    { name: 'poster', type: 'MediaPoster', sync: 'setPoster', optional: true },
    { name: 'sources', type: 'MediaSource[]', sync: 'setSources', optional: true },
    { name: 'layout', type: "'grid' | 'list' | 'cards'", sync: 'setLayout', optional: true },
    { name: 'columns', type: 'number', sync: 'setColumns', optional: true },
    { name: 'mediaHeight', type: "'auto' | number | number[]", sync: 'setMediaHeight', optional: true },
    { name: 'fit', type: "'cover' | 'contain'", sync: 'setFit', optional: true },
    // How much larger than their window pictures are, in percent, to slide in it as the page scrolls.
    { name: 'parallax', type: 'number', sync: 'setParallax', optional: true },
    { name: 'editable', type: 'boolean', sync: 'setEditable', optional: true },
    { name: 'renameable', type: 'boolean', sync: 'setRenameable', optional: true },
    { name: 'manual', type: 'boolean', sync: 'setManual', optional: true },
    { name: 'atOnce', type: 'number', sync: 'setAtOnce', optional: true },
    { name: 'retries', type: 'number', sync: 'setRetries', optional: true },
    { name: 'keep', type: 'string', sync: 'setKeep', optional: true },
    { name: 'dropAnywhere', type: 'boolean', sync: 'setDropAnywhere', optional: true },
    { name: 'noDrop', type: 'boolean', sync: 'setNoDrop', optional: true },
    { name: 'disabled', type: 'boolean', sync: 'setDisabled', optional: true },
    { name: 'name', type: 'string', sync: 'setName', optional: true },
    { name: 'formValue', type: "'files' | 'results' | 'data'", sync: 'setFormValue', optional: true },
    { name: 'prompt', type: 'string', sync: 'setPrompt', optional: true },
    { name: 'hint', type: 'string', sync: 'setHint', optional: true },
    { name: 'words', type: 'Partial<MediaWords>', sync: 'setWords', optional: true },
    { name: 'editorWords', type: "Partial<import('@uispace/core/photo-editor').PhotoWords>", sync: 'setEditorWords', optional: true },
    { name: 'locale', type: 'string', sync: 'setLocale', optional: true },
  ],
  events: [
    { name: 'filesChange', type: '{ files: MediaFile[]; valid: boolean }', option: 'onChange' },
    { name: 'uploaded', type: '{ file: MediaFile; result: unknown }', option: 'onUploaded' },
    { name: 'allUploaded', type: '{ files: MediaFile[] }', option: 'onAllUploaded' },
  ],
  slots: [],
  agent: { actions: { start: 'Send the files that are waiting.', pause: 'Stop the uploads, or let them go on.', remove: 'Take a file out: pass its id.', undo: 'Bring back the file that was just taken out.', retry: 'Try a file that failed again: pass its id.', edit: 'Open a photo in the editor: pass its id.', play: 'Play or pause a film or a sound: pass its id.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'media-upload', ref: 'root', ':aria-label': 'state.prompt', ':data-layout': 'state.layout', ':data-fit': 'state.fit', ':data-parallax': "state.parallax ? '' : undefined", '--parallax': 'state.parallaxHalf', '--parallax-by': 'state.parallaxBy', ':data-over': "state.over ? '' : undefined", ':data-near': "state.near ? '' : undefined", ':data-some': "state.some ? '' : undefined", ':data-one': "state.many ? undefined : ''", ':data-disabled': "state.disabled ? '' : undefined" }, [
    el('input', { type: 'file', 'data-slot': 'media-upload-input', ':accept': 'state.accept || undefined', ':multiple': 'state.many', ':disabled': 'state.disabled', tabindex: '-1', 'aria-hidden': 'true' }),
    when('state.field', el('input', { type: 'file', 'data-slot': 'media-upload-value', ':name': 'state.field', ':multiple': 'state.many', tabindex: '-1', 'aria-hidden': 'true' })),
    when('state.textField', el('input', { type: 'hidden', 'data-slot': 'media-upload-text', ':name': 'state.textField' })),
    when('!state.full', el('div', { 'data-slot': 'media-upload-add' }, [
      el('button', { type: 'button', 'data-slot': 'media-upload-browse', ':disabled': 'state.disabled', '@click': 'controller.browse()' }, [
        el('span', { 'data-slot': 'media-upload-pile', 'aria-hidden': 'true' }, [el('i', {}), el('i', {}), el('i', {}, [icons.upload()])]),
        el('span', { 'data-slot': 'media-upload-words' }, [el('b', {}, [text('state.prompt')]), when('state.hint', el('small', {}, [text('state.hint')]))]),
        el('span', { 'data-slot': 'media-upload-choose', 'aria-hidden': 'true' }, [text('state.words.choose')]),
      ]),
      when('state.sources', el('div', { 'data-slot': 'media-upload-sources' }, [
        when('state.folder', source('folder', icons.folder(), 'controller.browseFolder()')),
        when('state.camera', source('camera', icons.camera(), "controller.capture('camera')")),
        when('state.voice', source('voice', icons.mic(), "controller.capture('voice')")),
        when('state.screen', source('screen', icons.screen(), "controller.capture('screen')")),
        when('state.link', source('link', icons.link(), 'controller.askLink()')),
      ])),
      when('state.linking', el('div', { 'data-slot': 'media-upload-linking' }, [
        el('input', { type: 'url', 'data-slot': 'media-upload-address', ':placeholder': 'state.words.linkHint', ':aria-label': 'state.words.linkHint', autocomplete: 'off' }),
        el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', ':disabled': 'state.fetching', '@click': 'controller.fetchLink()' }, [text('state.words.add')]),
      ])),
    ])),
    when('state.problem', el('p', { 'data-slot': 'media-upload-problem' }, [text('state.problem')])),
    when('state.totalOn', el('div', { 'data-slot': 'media-upload-total', '--p': 'state.totalP' }, [
      el('i', { 'aria-hidden': 'true' }),
      el('span', {}, [text('state.totalWords')]),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', ':aria-pressed': "state.paused ? 'true' : 'false'", '@click': 'controller.pause()' }, [text('state.pauseLabel')]),
    ])),
    when('state.some', el('ol', { 'data-slot': 'media-upload-files' }, [
      each('f', 'state.files', 'f.id', el('li', { 'data-slot': 'media-upload-item', ':data-id': 'f.id', ':data-held': "f.held ? '' : undefined" }, [
        el('div', { 'data-slot': 'media-upload-card', tabindex: '0', role: 'group', ':aria-label': 'f.said', ':data-status': 'f.status', ':data-movable': "f.movable ? '' : undefined", ':data-tinted': "f.tinted ? '' : undefined", '--p': 'f.p', '--tint': 'f.tint' }, [
          el('div', { 'data-slot': 'media-upload-head' }, [
            when('f.canRemove', btn('f.removeLabel', icons.close(), 'controller.remove(f.id)', { 'data-remove': '' })),
            el('div', { 'data-slot': 'media-upload-about' }, [
              when('f.naming', el('input', { type: 'text', 'data-slot': 'media-upload-naming', ':aria-label': 'f.nameLabel', autocomplete: 'off' })),
              when('!f.naming && f.canName', el('button', { type: 'button', 'data-slot': 'media-upload-name', ':aria-label': 'f.nameLabel', '@click': 'controller.rename(f.id)' }, [text('f.name')])),
              when('!f.naming && !f.canName', el('b', { 'data-slot': 'media-upload-name' }, [text('f.name')])),
              el('small', {}, [text('f.note')]),
            ]),
            el('div', { 'data-slot': 'media-upload-actions' }, [
              when('f.canRetry', btn('f.retryLabel', icons.reset(), 'controller.retry(f.id)')),
              when('f.canCut', btn('f.cutLabel', icons.scissors(), 'controller.cut(f.id)')),
              when('f.canEdit', btn('f.editLabel', icons.pen(), 'controller.edit(f.id)')),
              when('f.canSend', btn('f.sendLabel', icons.up(), 'controller.sendOne(f.id)')),
            ]),
          ]),
          el('div', { 'data-slot': 'media-upload-picture', '--ratio': 'f.ratio', '--tall': 'f.tall', ':data-natural': "f.natural ? '' : undefined", ':data-fixed': "f.fixed ? '' : undefined" }, [
            when('f.photo', el('img', { ':src': 'f.poster', alt: '', draggable: 'false', decoding: 'async' })),
            when('f.film', el('video', { ':data-src': 'f.filmUrl', preload: 'metadata', tabindex: '-1', 'aria-hidden': 'true' })),
            when('f.sound', el('audio', { ':data-src': 'f.url', preload: 'metadata' })),
            when('f.sound', el('svg', { 'data-slot': 'media-upload-wave', viewBox: '0 0 260 40', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [el('path', { ':d': 'f.shape' }), el('path', { ':d': 'f.shape' })])),
            when('f.page', el('pre', { 'data-slot': 'media-upload-page', 'aria-hidden': 'true' }, [text('f.text')])),
            when('f.paper', el('span', { 'data-slot': 'media-upload-paper' }, [text('f.kind')])),
            when('f.plays', el('div', { 'data-slot': 'media-upload-player' }, player)),
            when('f.trim', el('div', { 'data-slot': 'media-upload-cut', '--a': 'f.a', '--b': 'f.b' }, [
              el('div', { 'data-slot': 'media-upload-track' }, [el('i', { 'aria-hidden': 'true' }), cutEnd('a', 'from'), cutEnd('b', 'to')]),
              el('span', {}, [text('f.trimTime')]),
              el('button', { type: 'button', '@click': 'controller.cancelCut()' }, [text('state.words.cancel')]),
              el('button', { type: 'button', 'data-main': '', '@click': 'controller.applyCut()' }, [text('state.words.done')]),
            ])),
            when('f.busy', el('svg', { 'data-slot': 'media-upload-ring', viewBox: '0 0 36 36', 'aria-hidden': 'true' }, [el('circle', { cx: '18', cy: '18', r: '14' }), el('circle', { cx: '18', cy: '18', r: '14', pathLength: '1' })])),
            when("f.status === 'done'", el('i', { 'data-slot': 'media-upload-tick', 'aria-hidden': 'true' }, [icons.tick()])),
          ]),
        ]),
      ])),
    ])),
    when('state.undo || state.start', el('div', { 'data-slot': 'media-upload-foot' }, [
      when('state.undo', el('span', { 'data-slot': 'media-upload-undo' }, [el('span', {}, [text('state.undo')]), el('button', { type: 'button', '@click': 'controller.undo()' }, [text('state.words.undo')])])),
      when('state.start', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', '@click': 'controller.start()' }, [text('state.start')])),
    ])),
    el('span', { 'data-slot': 'sr-only', role: 'status' }, [text('state.said')]),
    when('state.cam', el('div', { 'data-slot': 'media-upload-capture', 'data-us': '', role: 'dialog', 'aria-modal': 'true', ':aria-label': 'state.camLabel', ':data-kind': 'state.cam', ':data-recording': "state.camOn ? '' : undefined" }, [
      el('div', { 'data-slot': 'media-upload-booth' }, [
        when("state.cam !== 'voice'", el('video', { 'data-slot': 'media-upload-live', 'aria-hidden': 'true' })),
        when("state.cam === 'voice'", el('canvas', { 'data-slot': 'media-upload-levels', 'aria-hidden': 'true' })),
        when('state.camError', el('p', { role: 'alert' }, [text('state.camError')])),
        when('state.camOn', el('span', { 'data-slot': 'media-upload-clock' }, [el('i', { 'aria-hidden': 'true' }), text('state.camTime')])),
        el('div', { 'data-slot': 'media-upload-desk' }, [
          btn('state.words.close', icons.close(), 'controller.closeCapture()'),
          el('button', { type: 'button', 'data-slot': 'media-upload-shutter', ':aria-label': 'state.camOn ? state.words.done : state.camFilm ? state.words.record : state.words.shoot', ':data-film': "state.camFilm || state.cam !== 'camera' ? '' : undefined", ':disabled': '!state.camLive', '@click': 'controller.shutter()' }, [el('i', {})]),
          when('state.camMany', btn('state.words.flip', icons.reset(), 'controller.flipCamera()')),
          when('!state.camMany', el('span', {})),
        ]),
        when('state.camChoose', prim('SegmentedControl', { 'data-part': 'media-upload-modes', ':value': 'state.camMode', '@valueChange': 'controller.captureMode($value)', ':aria-label': 'state.camLabel' }, [
          prim('SegmentedControlIndicator'), prim('SegmentedControlItem', { value: 'photo' }, [text('state.words.photo')]), prim('SegmentedControlItem', { value: 'film' }, [text('state.words.film')]),
        ])),
      ]),
    ])),
    when('state.editing', el('div', { 'data-slot': 'media-upload-editor', 'data-us': '', role: 'dialog', 'aria-modal': 'true', ':aria-label': 'state.editLabel' }, [
      use(PhotoEditor, { ':image': 'state.editUrl', ':alt': 'state.editName', ':closable': 'true', ':maxSize': 'state.editSize', ':type': 'state.editType', ':words': 'state.editorWords', '@save': 'controller.edited($event)', '@dismiss': 'controller.closeEditor()' }),
    ])),
  ]),
  demo: {
    imports: ['boatFiles', 'pretendSend', 'boatSources', 'boatImages'],
    state: { look: "'cards'" },
    props: { files: 'boatFiles', send: 'pretendSend', layout: 'look', sources: 'boatSources', accept: "'image/*,video/*,audio/*,.pdf,.txt'", maxMb: '50', images: 'boatImages', parallax: '14', editable: 'true', renameable: 'true', prompt: "'Drop photos, films or sound'" },
    controls: [
      { label: 'Cards', set: ['look', "'cards'"] },
      { label: 'Grid', set: ['look', "'grid'"] },
      { label: 'List', set: ['look', "'list'"] },
    ],
    events: { uploaded: '`${e.file.name} is up`' },
  },
})
