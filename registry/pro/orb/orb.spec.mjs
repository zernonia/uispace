import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Orb',
  slug: 'orb',
  description: 'A glossy, slowly churning sphere that turns to face the pointer.',
  controller: { create: 'createOrb', from: '@uiverse/pro/orb', types: [] },
  // CSS colour; default the theme's primary.
  props: [{ name: 'color', type: 'string', sync: 'setColor', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'orb', ref: 'root' }, [
    el('canvas', { 'data-slot': 'orb-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'orb-content' }, [slot('default', null)]),
  ]),
  demo: {},
})
