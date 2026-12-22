import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'LogosCycle',
  slug: 'logos-cycle',
  block: 'Logos',
  description: 'A wall of customer names where, every few seconds, one tile flips over to a name that wasn’t showing.',
  controller: { create: 'createLogosCycle', from: '@uispace/core/blocks/logos-cycle', types: ['Logo'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'logos', type: 'Logo[]', sync: 'setLogos' },
    // How many tiles show at once.
    { name: 'visible', type: 'number', sync: 'setVisible', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'logos-cycle', 'data-block': '', ref: 'root' }, [
    el('p', { 'data-slot': 'logos-cycle-title' }, [text('state.heading')]),
    el('ul', { 'data-slot': 'logos-cycle-grid' }, [
      each('c', 'state.cells', 'c.key', el('li', { 'data-slot': 'logos-cycle-cell' }, [when('c.src', el('img', { 'data-slot': 'logo-image', ':src': 'c.src', ':alt': 'c.name', draggable: 'false', decoding: 'async' }), el('span', { 'data-slot': 'logo-mark' }, [el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('path', { ':d': 'c.mark', 'fill-rule': 'evenodd' })]), text('c.name')]))])),
    ]),
  ]),
  demo: { imports: ['logoNames'], props: { heading: "'Trusted by teams at'", logos: 'logoNames' } },
})
