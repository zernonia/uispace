import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PhotoPile',
  slug: 'photo-pile',
  description: 'Prints scattered on a table. Pick one up, throw it and it slides to a stop; one press lays them all out in rows.',
  controller: { create: 'createPhotoPile', from: '@uispace/core/photo-pile', types: ['PilePhoto'] },
  props: [
    { name: 'photos', type: 'PilePhoto[]', sync: 'setPhotos' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'pick', type: '{ id: string }', option: 'onPick' }],
  slots: [],
  agent: { actions: { toggle: 'Lay the photos out in rows, or scatter them.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'photo-pile', ref: 'root', role: 'group', ':aria-label': 'state.label' }, [
    el('div', { 'data-slot': 'photo-pile-table' }, [
      each('p', 'state.photos', 'p.id', el('figure', { 'data-slot': 'photo-pile-print', ':data-id': 'p.id', tabindex: '0', role: 'group', ':aria-label': 'p.label', '--i': 'p.i' }, [
        el('img', { ':src': 'p.image', ':alt': 'p.alt', draggable: 'false', decoding: 'async' }),
        when('p.caption', el('figcaption', { 'aria-hidden': 'true' }, [text('p.caption')])),
      ])),
    ]),
    el('button', { type: 'button', 'data-slot': 'photo-pile-tidy', '@click': 'controller.toggle()' }, [text("state.tidy ? 'Scatter' : 'Tidy up'")]),
  ]),
  demo: { imports: ['pilePhotos'], props: { photos: 'pilePhotos', label: "'Iceland, winter'" }, events: { pick: '`Picked up ${e.id}`' } },
})
