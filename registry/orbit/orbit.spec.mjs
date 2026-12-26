import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Orbit',
  slug: 'orbit',
  description: 'People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.',
  controller: { create: 'createOrbit', from: '@uispace/core/orbit', types: ['OrbitItem'] },
  props: [
    { name: 'items', type: 'OrbitItem[]', sync: 'setItems' },
    // Seconds for one turn.
    { name: 'seconds', type: 'number', sync: 'setSeconds', optional: true },
    { name: 'rings', type: 'number', sync: 'setRings', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'select', type: '{ item: OrbitItem }', option: 'onSelect' }],
  slots: [{ name: 'default' }],
  agent: { actions: { pick: 'Choose one: pass its id.' } },
  mount: 'root',
  template: el('div', { 'data-slot': 'orbit', ref: 'root', role: 'group', ':aria-label': 'state.label', ':data-reading': "state.on ? '' : undefined" }, [
    each('g', 'state.rings', 'g.id', el('span', { 'data-slot': 'orbit-ring', '--r': 'g.r', 'aria-hidden': 'true' })),
    el('div', { 'data-slot': 'orbit-centre' }, [slot('default')]),
    each('x', 'state.items', 'x.id', el('button', { type: 'button', 'data-slot': 'orbit-item', ':data-id': 'x.id', ':data-on': "x.on ? '' : undefined", ':aria-label': 'x.label', '--at': 'x.at', '--r': 'x.r', '--dir': 'x.dir', '--i': 'x.i', '--tint': 'x.color', '@click': 'controller.pick(x.id)' }, [
      el('span', { 'data-slot': 'orbit-face' }, [when('x.image', el('img', { ':src': 'x.image', alt: '', draggable: 'false', decoding: 'async' }), el('i', { 'aria-hidden': 'true' }, [text('x.icon')]))]),
      el('span', { 'data-slot': 'orbit-card', 'aria-hidden': 'true' }, [el('b', {}, [text('x.label')]), when('x.text', el('small', {}, [text('x.text')]))]),
    ])),
  ]),
  demo: {
    imports: ['orbitTeam'],
    props: { items: 'orbitTeam', label: "'The team'" },
    content: '<span class="orbit-hub"><b>9</b><small>online now</small></span>',
    events: { select: '`Say hello to ${e.item.label}`' },
  },
})
