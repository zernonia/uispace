import { defineComponent, el, text, each, when, prim, use } from '../spec.mjs'
import { icons } from '../_canvas-icons.mjs'
import NumberScrubber from '../number-scrubber/number-scrubber.spec.mjs'

const btn = (label, icon, click, extra = {}) => el('button', { type: 'button', 'data-slot': 'photo-editor-button', 'aria-label': label, title: label, '@click': click, ...extra }, [icon])
const grip = (at, label, extra = {}) => el('button', { type: 'button', 'data-slot': 'photo-editor-grip', 'data-grip': at, 'aria-label': label, ...extra })
const tool = (value, label, icon) => prim('Radio', { value, 'aria-label': label, title: label }, [icon])

export default defineComponent({
  name: 'PhotoEditor',
  slug: 'photo-editor',
  description: 'Crop, straighten, filter, correct, draw on and hide parts of a photo, all in the browser. Every step can be undone, edits can be saved and opened again, and Done hands you a finished file.',
  controller: { create: 'createPhotoEditor', from: '@uispace/core/photo-editor', types: ['PhotoEdits', 'PhotoResult', 'PhotoTab', 'PhotoAspect'] },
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
  template: el('section', { 'data-slot': 'photo-editor', ref: 'root', 'aria-label': 'Photo editor', ':data-tab': 'state.tab', ':data-busy': "state.busy ? '' : undefined" }, [
    el('header', { 'data-slot': 'photo-editor-bar' }, [
      btn('Undo', icons.undo(), 'controller.undo()', { ':disabled': '!state.canUndo' }),
      btn('Redo', icons.redo(), 'controller.redo()', { ':disabled': '!state.canRedo' }),
      el('button', { type: 'button', 'data-slot': 'photo-editor-link', ':disabled': '!state.changed', '@click': 'controller.reset()' }, ['Reset']),
      el('span', { 'data-slot': 'photo-editor-space' }),
      when('state.closable', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'ghost', 'data-size': 'sm', '@click': 'controller.cancel()' }, ['Cancel'])),
      el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', ':disabled': '!state.ready || state.busy', '@click': 'controller.save()' }, [text('state.done')]),
    ]),
    el('div', { 'data-slot': 'photo-editor-stage', tabindex: '0', role: 'group', ':aria-label': "state.cropping ? 'Crop: arrow keys move it' : 'Photo'", ':data-tool': "state.tab === 'draw' ? state.tool : undefined" }, [
      el('canvas', { 'data-slot': 'photo-editor-canvas', role: 'img', ':aria-label': 'state.alt' }),
      when('!state.ready', el('span', { 'data-slot': 'photo-editor-wait', role: 'status' }, [text("state.failed ? 'This photo couldn’t be opened' : 'Opening…'")])),
      when('state.ready && state.cropping', el('div', { 'data-slot': 'photo-editor-frame' }, [
        el('i', { 'aria-hidden': 'true' }),
        grip('nw', 'Top left corner'), grip('ne', 'Top right corner'), grip('se', 'Bottom right corner'), grip('sw', 'Bottom left corner'),
        grip('n', 'Top edge', { tabindex: '-1' }), grip('e', 'Right edge', { tabindex: '-1' }), grip('s', 'Bottom edge', { tabindex: '-1' }), grip('w', 'Left edge', { tabindex: '-1' }),
      ])),
      when('state.hasPick', el('div', { 'data-slot': 'photo-editor-pick', ':data-ends': "state.ends ? '' : undefined" }, [
        when('state.boxy', grip('size', 'Size', { tabindex: '-1' })),
        when('state.boxy', grip('turn', 'Turn', { tabindex: '-1' })),
      ])),
      when('state.ends', grip('a', 'Start of the arrow', { tabindex: '-1' })),
      when('state.ends', grip('z', 'Point of the arrow', { tabindex: '-1' })),
    ]),
    el('div', { 'data-slot': 'photo-editor-tools' }, [
      when("state.tab === 'crop'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        use(NumberScrubber, { label: 'Straighten', unit: '°', ':ruler': 'true', ':value': 'state.tilt', ':min': '-45', ':max': '45', ':step': '1', '@valueChange': 'controller.tilt($event.value)', '@commit': 'controller.rest()' }),
        el('div', { 'data-slot': 'photo-editor-row' }, [
          btn('Turn left', icons.rotateLeft(), 'controller.rotate()'),
          btn('Mirror', icons.flip(), 'controller.mirror()'),
          prim('RadioGroup', { 'data-part': 'photo-editor-shapes', 'data-variant': 'chips', ':value': 'state.aspect', '@valueChange': 'controller.shape($value)', 'aria-label': 'Shape' }, [
            each('a', 'state.aspects', 'a.id', prim('Radio', { ':value': 'a.id' }, [text('a.label')])),
          ]),
        ]),
      ])),
      when("state.tab === 'filter'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        prim('RadioGroup', { 'data-part': 'photo-editor-filters', ':value': 'state.filter', '@valueChange': 'controller.filter($value)', 'aria-label': 'Filter' }, [
          each('f', 'state.filters', 'f.id', prim('Radio', { ':value': 'f.id' }, [el('canvas', { ':data-filter': 'f.id', width: '112', height: '112', 'aria-hidden': 'true' }), el('span', {}, [text('f.label')])])),
        ]),
      ])),
      when("state.tab === 'adjust'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        use(NumberScrubber, { ':label': 'state.amountLabel', ':ruler': 'true', ':value': 'state.amount', ':min': '-100', ':max': '100', ':step': '2', '@valueChange': 'controller.adjust($event.value)', '@commit': 'controller.rest()' }),
        prim('RadioGroup', { 'data-part': 'photo-editor-kinds', 'data-variant': 'chips', ':value': 'state.adjusting', '@valueChange': 'controller.choose($value)', 'aria-label': 'What to change' }, [
          each('a', 'state.adjusts', 'a.id', prim('Radio', { ':value': 'a.id' }, [text('a.label'), when('a.on', el('i', { 'data-slot': 'photo-editor-dot' }))])),
        ]),
      ])),
      when("state.tab === 'draw'", el('div', { 'data-slot': 'photo-editor-panel' }, [
        prim('RadioGroup', { 'data-part': 'photo-editor-pens', ':value': 'state.tool', '@valueChange': 'controller.take($value)', 'aria-label': 'Tool' }, [
          tool('move', 'Move', icons.hand()), tool('pen', 'Pen', icons.pen()), tool('arrow', 'Arrow', icons.arrow()), tool('box', 'Box', icons.box()), tool('oval', 'Oval', icons.oval()), tool('text', 'Text', icons.letters()), tool('hide', 'Hide', icons.hide()),
        ]),
        el('div', { 'data-slot': 'photo-editor-row' }, [
          when('state.isText', el('input', { type: 'text', 'data-slot': 'photo-editor-words', 'aria-label': 'Words', placeholder: 'Words', autocomplete: 'off' })),
          when('state.canColor', prim('RadioGroup', { 'data-part': 'photo-editor-colors', 'data-variant': 'swatches', ':value': 'state.color', '@valueChange': 'controller.paint($value)', 'aria-label': 'Colour' }, [
            each('c', 'state.colors', 'c', prim('Radio', { ':value': 'c', '--swatch': 'c', ':aria-label': 'c' })),
          ])),
          when('!state.canColor && !state.hasPick', el('small', {}, ['Draw over what shouldn’t be seen. It is gone from the file, not covered.'])),
          when('state.canFill', btn('Filled in', icons.fill(), 'controller.fill()', { ':aria-pressed': "state.filled ? 'true' : 'false'" })),
          when('state.hasPick', btn('Delete', icons.trash(), 'controller.remove()')),
        ]),
      ])),
    ]),
    when('state.many', prim('SegmentedControl', { 'data-part': 'photo-editor-tabs', ':value': 'state.tab', '@valueChange': 'controller.show($value)', 'aria-label': 'Tools' }, [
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
