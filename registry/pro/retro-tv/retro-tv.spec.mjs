import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'RetroTv',
  slug: 'retro-tv',
  description: 'A chunky old television on a side table, its curved screen flickering with colour bars and scanlines; a click changes the channel through static.',
  controller: { create: 'createRetroTv', from: '@uispace/pro/retro-tv', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'retro-tv', ref: 'root' }, [
    el('canvas', { 'data-slot': 'retro-tv-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'retro-tv-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Change the channel</strong>' },
})
