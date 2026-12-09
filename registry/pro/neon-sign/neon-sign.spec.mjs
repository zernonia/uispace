import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'NeonSign',
  slug: 'neon-sign',
  description: 'Your words in glowing glass tubes on a brick wall, humming and flickering with light washing the bricks; a click switches it off and it stutters back on.',
  controller: { create: 'createNeonSign', from: '@uiverse/pro/neon-sign', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
    // The words to show.
    { name: 'text', type: 'string', sync: 'setText', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'neon-sign', ref: 'root' }, [
    el('canvas', { 'data-slot': 'neon-sign-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'neon-sign-content' }, [slot('default', null)]),
  ]),
  demo: { props: { text: "'open late'" } },
})
