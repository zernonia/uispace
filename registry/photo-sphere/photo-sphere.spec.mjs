import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'PhotoSphere',
  slug: 'photo-sphere',
  description: 'Photographs all round a globe. Flick it and it spins on; press one and it comes to the front with its name.',
  controller: { create: 'createPhotoSphere', from: '@uispace/core/photo-sphere', types: ['SpherePhoto'] },
  props: [
    { name: 'items', type: 'SpherePhoto[]', sync: 'setItems' },
    // Degrees a second it turns by itself. 0 keeps it still.
    { name: 'spin', type: 'number', sync: 'setSpin', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'select', type: '{ item: SpherePhoto }', option: 'onSelect' }],
  slots: [],
  agent: { actions: { pick: 'Bring a photo to the front: pass its id.', clear: 'Put it back.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'photo-sphere', ref: 'root', role: 'group', ':aria-label': 'state.label', ':data-picked': "state.picked ? '' : undefined" }, [
    el('div', { 'data-slot': 'photo-sphere-ball' }, [
      each('t', 'state.tiles', 't.key', el('button', { type: 'button', 'data-slot': 'photo-sphere-tile', ':data-at': 't.at', ':tabindex': 't.real ? 0 : -1', ':aria-hidden': "t.real ? undefined : 'true'", ':aria-label': 't.label', ':data-on': "t.on ? '' : undefined", '--lon': 't.lon', '--lat': 't.lat', '@click': 'controller.pick(t.id, t.at)' }, [
        el('img', { ':src': 't.image', alt: '', draggable: 'false', decoding: 'async' }),
      ])),
    ]),
    el('p', { 'data-slot': 'photo-sphere-label', role: 'status' }, [text('state.picked')]),
  ]),
  demo: { imports: ['worldPhotos'], props: { items: 'worldPhotos', label: "'Places we went'" }, events: { select: 'e.item.label' } },
})
