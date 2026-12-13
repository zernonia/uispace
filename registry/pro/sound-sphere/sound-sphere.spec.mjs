import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'SoundSphere',
  slug: 'sound-sphere',
  description: 'A sphere pulsing to an unheard beat, its surface rippling in rings; it leans toward the pointer and kicks on a click.',
  controller: { create: 'createSoundSphere', from: '@uispace/pro/sound-sphere', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'sound-sphere', ref: 'root' }, [
    el('canvas', { 'data-slot': 'sound-sphere-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'sound-sphere-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Feel the beat</strong>' },
})
