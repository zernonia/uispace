import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'ToriiDusk',
  slug: 'torii-dusk',
  description: 'A vermilion shrine gate standing in still water at dusk, mist on the surface and lanterns drifting past; the pointer swings the view and a click brightens the lanterns.',
  controller: { create: 'createToriiDusk', from: '@uispace/pro/torii-dusk', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'torii-dusk', ref: 'root' }, [
    el('canvas', { 'data-slot': 'torii-dusk-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'torii-dusk-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Walk around the gate</strong>' },
})
