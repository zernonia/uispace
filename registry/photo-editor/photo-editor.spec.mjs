import { defineComponent, el, text, each, when, prim, use } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'
import NumberScrubber from '../number-scrubber/number-scrubber.spec.mjs'

const btn = (word, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'photo-editor-button', ':aria-label': `state.words.${word}`, ':title': `state.words.${word}`, '@click': click, ...extra }, [icon])
const grip = (at, word, extra = {}) => el('button', { type: 'button', 'data-slot': 'photo-editor-grip', 'data-grip': at, ':aria-label': `state.words.${word}`, ...extra })
const tool = (value, icon) => prim('Radio', { value, ':aria-label': `state.words.${value}`, ':title': `state.words.${value}` }, [icon])

export default defineComponent({
  name: 'PhotoEditor',
  slug: 'photo-editor',
  description: 'Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.',
  controller: { create: 'createPhotoEditor', from: '@uispace/core/photo-editor', types: ['PhotoEdits', 'PhotoResult', 'PhotoTab', 'PhotoAspect', 'PhotoWords'] },
  props: [
    { name: 'image', type: 'string', sync: 'setImage' },
    { name: 'alt', type: 'string', sync: 'setAlt', optional: true },
    // Edits saved earlier, to carry on from.
    { name: 'edits', type: 'PhotoEdits', sync: 'setEdits', optional: true },
    { name: 'tabs', type: 'PhotoTab[]', sync: 'setTabs', optional: true },
    { name: 'tab', type: 'PhotoTab', sync: 'setTab', optional: true },
    { name: 'aspects', type: 'PhotoAspect[]', sync: 'setAspects', optional: true },
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    { name: 'type', type: "'image/jpeg' | 'image/png' | 'image/webp'", sync: 'setType', optional: true },
    { name: 'quality', type: 'number', sync: 'setQuality', optional: true },
    { name: 'maxSize', type: 'number', sync: 'setMaxSize', optional: true },
    { name: 'doneLabel', type: 'string', sync: 'setDoneLabel', optional: true },
    { name: 'closable', type: 'boolean', sync: 'setClosable', optional: true },
    // Show the crop as a circle, for a picture that will be shown in one.
    { name: 'round', type: 'boolean', sync: 'setRound', optional: true },
    // Every word in it, in your language.
    { name: 'words', type: 'Partial<PhotoWords>', sync: 'setWords', optional: true },
  ],
  events: [
    { name: 'save', type: 'PhotoResult', option: 'onSave' },
    { name: 'dismiss', type: '{ edits: PhotoEdits }', option: 'onCancel' },
    { name: 'edit', type: '{ edits: PhotoEdits }', option: 'onEdit' },
  ],
  slots: [],
  agent: {
    actions: {
      show: 'Open a set of tools: crop, filter, adjust or draw.', rotate: 'A quarter turn to the left.', mirror: 'Mirror it left to right.', tilt: 'Straighten it: degrees from -45 to 45.',
      shape: 'Crop to a shape: free, own, 1:1, 4:5, 3:2 or 16:9.', filter: 'Choose a filter: none, vivid, gold, coast, chalk, plum, print, mono or ink.', choose: 'Choose what adjust changes: brightness, contrast, colour, warmth, fade or vignette.', adjust: 'Set the chosen correction, from -100 to 100.',
      undo: 'One step back.', redo: 'One step forward again.', reset: 'Back to the photo as it was.', save: 'Make the file.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'photo-editor', ref: 'root', ':aria-label': 'state.words.editor', ':data-tab': 'state.tab', ':data-busy': "state.busy ? '' : undefined" }, [
    el('header', { 'data-slot': 'photo-editor-bar' }, [
      btn('undo', icons.undo(), 'controller.undo()', { ':disabled': '!state.canUndo' }),
      btn('redo', icons.redo(), 'controller.redo()', { ':disabled': '!state.canRedo' }),
      el('button', { type: 'button', 'data-slot': 'photo-editor-link', ':disabled': '!state.changed', '@click': 'controller.reset()' }, [text('state.words.reset')]),
      el('span', { 'data-slot': 'photo-editor-space' }),
      when('state.closable', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'sm', '@click': 'controller.cancel()' }, [text('state.words.cancel')])),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', ':disabled': '!state.ready || state.busy', '@click': 'controller.save()' }, [text('state.done')]),
    ]),
    el('div', { 'data-slot': 'photo-editor-stage', tabindex: '0', role: 'group', ':aria-label': 'state.cropping ? state.words.cropStage : state.words.stage', ':data-tool': "state.tab === 'draw' ? state.tool : undefined" }, [
      el('canvas', { 'data-slot': 'photo-editor-canvas', role: 'img', ':aria-label': 'state.alt' }),
      when('!state.ready', el('span', { 'data-slot': 'photo-editor-wait', role: 'status' }, [text('state.failed ? state.words.failed : state.words.opening')])),
      when('state.ready && state.cropping', el('div', { 'data-slot': 'photo-editor-frame', ':data-round': "state.round ? '' : undefined" }, [
        el('i', { 'aria-hidden': 'true' }),
        grip('nw', 'topLeft'), grip('ne', 'topRight'), grip('se', 'bottomRight'), grip('sw', 'bottomLeft'),
        grip('n', 'top', { tabindex: '-1' }), grip('e', 'right', { tabindex: '-1' }), grip('s', 'bottom', { tabindex: '-1' }), grip('w', 'left', { tabindex: '-1' }),
      ])),
      when('state.hasPick', el('div', { 'data-slot': 'photo-editor-pick', ':data-ends': "state.ends ? '' : undefined" }, [
        when('state.boxy', grip('size', 'size', { tabindex: '-1' })),
        when('state.boxy', grip('turn', 'rotate', { tabindex: '-1' })),
      ])),
      when('state.ends', grip('a', 'arrowStart', { tabindex: '-1' })),
      when('state.ends', grip('z', 'arrowEnd', { tabindex: '-1' })),
    ]),
    el('div', { 'data-slot': 'photo-editor-tools' }, [
      when("state.tab === 'crop'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        use(NumberScrubber, { ':label': 'state.words.straighten', unit: '°', ':ruler': 'true', ':value': 'state.tilt', ':min': '-45', ':max': '45', ':step': '1', '@valueChange': 'controller.tilt($event.value)', '@commit': 'controller.rest()' }),
        el('div', { 'data-slot': 'photo-editor-row' }, [
          btn('turn', icons.rotateLeft(), 'controller.rotate()'),
          btn('mirror', icons.flip(), 'controller.mirror()'),
          when('!state.round', prim('RadioGroup', { 'data-part': 'photo-editor-shapes', 'data-variant': 'chips', ':value': 'state.aspect', '@valueChange': 'controller.shape($value)', ':aria-label': 'state.words.shape' }, [
            each('a', 'state.aspects', 'a.id', prim('Radio', { ':value': 'a.id' }, [text('a.label')])),
          ])),
        ]),
      ])),
      when("state.tab === 'filter'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        prim('RadioGroup', { 'data-part': 'photo-editor-filters', ':value': 'state.filter', '@valueChange': 'controller.filter($value)', ':aria-label': 'state.words.filter' }, [
          each('f', 'state.filters', 'f.id', prim('Radio', { ':value': 'f.id' }, [el('canvas', { ':data-filter': 'f.id', width: '112', height: '112', 'aria-hidden': 'true' }), el('span', {}, [text('f.label')])])),
        ]),
      ])),
      when("state.tab === 'adjust'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        use(NumberScrubber, { ':label': 'state.amountLabel', ':ruler': 'true', ':value': 'state.amount', ':min': '-100', ':max': '100', ':step': '2', '@valueChange': 'controller.adjust($event.value)', '@commit': 'controller.rest()' }),
        prim('RadioGroup', { 'data-part': 'photo-editor-kinds', 'data-variant': 'chips', ':value': 'state.adjusting', '@valueChange': 'controller.choose($value)', ':aria-label': 'state.words.change' }, [
          each('a', 'state.adjusts', 'a.id', prim('Radio', { ':value': 'a.id' }, [text('a.label'), when('a.on', el('i', { 'data-slot': 'photo-editor-dot' }))])),
        ]),
      ])),
      when("state.tab === 'draw'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        prim('RadioGroup', { 'data-part': 'photo-editor-pens', ':value': 'state.tool', '@valueChange': 'controller.take($value)', ':aria-label': 'state.words.tool' }, [
          tool('move', icons.hand()), tool('pen', icons.pen()), tool('arrow', icons.arrow()), tool('box', icons.box()), tool('oval', icons.oval()), tool('text', icons.letters()), tool('hide', icons.hide()),
        ]),
        el('div', { 'data-slot': 'photo-editor-row' }, [
          when('state.isText', el('input', { type: 'text', 'data-slot': 'photo-editor-words', ':aria-label': 'state.words.words', ':placeholder': 'state.words.words', autocomplete: 'off' })),
          when('state.canColor', prim('RadioGroup', { 'data-part': 'photo-editor-colors', 'data-variant': 'swatches', ':value': 'state.color', '@valueChange': 'controller.paint($value)', ':aria-label': 'state.words.color' }, [
            each('c', 'state.colors', 'c', prim('Radio', { ':value': 'c', '--swatch': 'c', ':aria-label': 'c' })),
          ])),
          when('!state.canColor && !state.hasPick', el('small', {}, [text('state.words.hideHint')])),
          when('state.canFill', btn('fill', icons.fill(), 'controller.fill()', { ':aria-pressed': "state.filled ? 'true' : 'false'" })),
          when('state.hasPick', btn('copy', icons.copy(), 'controller.copy()')),
          when('state.hasPick', btn('remove', icons.trash(), 'controller.remove()')),
        ]),
      ])),
    ]),
    when('state.many', prim('SegmentedControl', { 'data-part': 'photo-editor-tabs', ':value': 'state.tab', '@valueChange': 'controller.show($value)', ':aria-label': 'state.words.tools' }, [
      prim('SegmentedControlIndicator'),
      each('t', 'state.tabs', 't.id', prim('SegmentedControlItem', { ':value': 't.id' }, [text('t.label')])),
    ])),
  ]),
  demo: {
    imports: ['editorPhoto', 'savedPhoto'],
    props: { image: 'editorPhoto', alt: "'Sea stacks off a black beach'", maxSize: '2400', doneLabel: "'Done'" },
    events: { save: 'savedPhoto(e)' },
  },
})
