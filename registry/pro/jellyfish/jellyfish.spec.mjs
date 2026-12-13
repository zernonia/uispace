import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'Jellyfish',
  slug: 'jellyfish',
  description: 'Translucent jellyfish pulsing through deep water with long tentacles trailing; they drift toward the pointer and all pulse at once on a click.',
  controller: { create: 'createJellyfish', from: '@uispace/pro/jellyfish', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'jellyfish', ref: 'root' }, [
    el('canvas', { 'data-slot': 'jellyfish-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'jellyfish-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Follow the glow</strong>' },
})
