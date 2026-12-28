import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

const face = (img, initial) => when(img, el('img', { ':src': img, alt: '', draggable: 'false', decoding: 'async' }), el('i', { 'aria-hidden': 'true' }, [text(initial)]))

export default defineComponent({
  name: 'ImageAnnotator',
  slug: 'image-annotator',
  description: 'Comments pinned to a picture: press anywhere to leave one, drag it to point better, answer, and settle it when it’s dealt with. For design reviews, repairs and proofs.',
  controller: { create: 'createImageAnnotator', from: '@uispace/core/image-annotator', types: ['AnnotatorPin'] },
  props: [
    { name: 'src', type: 'string', sync: 'setSrc' },
    // Each pin: where it is from 0 to 1, and its notes, first one first.
    { name: 'pins', type: 'AnnotatorPin[]', sync: 'setPins' },
    { name: 'me', type: '{ name: string; image?: string }', sync: 'setMe' },
    { name: 'alt', type: 'string', sync: 'setAlt', optional: true },
    { name: 'readonly', type: 'boolean', sync: 'setReadonly', optional: true },
  ],
  events: [{ name: 'change', type: "{ pins: AnnotatorPin[]; pin: AnnotatorPin; action: 'add' | 'reply' | 'move' | 'resolve' | 'reopen' }", option: 'onChange' }],
  slots: [],
  agent: { actions: { setOpen: 'Open or close a comment: pass its id, and true or false.', settle: 'Mark a comment as dealt with, or open it again: pass its id.', toggleSettled: 'Show or hide the settled ones.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'image-annotator', ref: 'root', ':aria-label': "state.alt || 'Picture with comments'", ':data-writable': "state.writable ? '' : undefined" }, [
    el('div', { 'data-slot': 'image-annotator-photo' }, [
      el('img', { ':src': 'state.src', ':alt': 'state.alt', draggable: 'false' }),
      each('p', 'state.pins', 'p.id', el('span', { 'data-slot': 'image-annotator-spot', '--x': 'p.x', '--y': 'p.y', ':data-open': "p.open ? '' : undefined", ':data-resolved': "p.resolved ? '' : undefined", ':data-new': "p.isNew ? '' : undefined", ':data-moving': "p.moving ? '' : undefined" }, [
        prim('Popover', { ':open': 'p.open', '@openChange': 'controller.setOpen(p.id, $value)' }, [
          prim('PopoverTrigger', { 'data-part': 'image-annotator-pin', ':data-pin': 'p.id', ':aria-label': 'p.label' }, [when('p.face', el('img', { ':src': 'p.face', alt: '', draggable: 'false', decoding: 'async' })), el('b', { 'aria-hidden': 'true' }, [text('p.n')])]),
          prim('PopoverContent', { 'data-part': 'image-annotator-panel', ':data-pin': 'p.id', ':aria-label': 'p.title', side: 'right', align: 'start' }, [
            el('header', {}, [el('b', {}, [text('p.title')]), when('!p.isNew && state.writable', el('button', { type: 'button', '@click': 'controller.settle(p.id)' }, [text('p.settle')]))]),
            each('x', 'p.notes', 'x.id', el('div', { 'data-slot': 'image-annotator-note' }, [
              face('x.image', 'x.initial'),
              el('div', {}, [el('span', {}, [el('b', {}, [text('x.author')]), el('small', {}, [text('x.time')])]), el('p', {}, [text('x.text')])]),
            ])),
            when('state.writable', el('div', { 'data-slot': 'image-annotator-write' }, [
              el('textarea', { ':placeholder': 'p.hint', ':aria-label': 'p.hint' }),
              el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'solid', 'data-size': 'sm', '@click': 'controller.send(p.id)' }, [text('p.send')]),
            ])),
          ]),
        ]),
      ])),
    ]),
    el('footer', { 'data-slot': 'image-annotator-foot' }, [
      el('span', { role: 'status' }, [text('state.count')]),
      when('state.done > 0', el('button', { type: 'button', 'data-slot': 'image-annotator-link', ':aria-pressed': "state.settled ? 'true' : 'false'", '@click': 'controller.toggleSettled()' }, [text('state.doneLabel')])),
      when('state.writable', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', 'data-size': 'sm', '@click': 'controller.add()' }, ['Add a comment'])),
    ]),
  ]),
  demo: {
    imports: ['deskPhoto', 'deskPins', 'annotatorMe'],
    props: { src: 'deskPhoto', pins: 'deskPins', me: 'annotatorMe', alt: "'A desk by the window, before the shoot'" },
    events: { change: '`${e.action}: ${e.pin.notes.at(-1)?.text ?? ""}`' },
  },
})
