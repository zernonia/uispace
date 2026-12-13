import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'OrigamiCrane',
  slug: 'origami-crane',
  description: 'A folded paper crane gliding in slow circles against a paper sky; the pointer tilts its flight and holding makes it climb.',
  controller: { create: 'createOrigamiCrane', from: '@uispace/pro/origami-crane', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'origami-crane', ref: 'root' }, [
    el('canvas', { 'data-slot': 'origami-crane-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'origami-crane-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Fly with it</strong>' },
})
