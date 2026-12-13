import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'CodeRain',
  slug: 'code-rain',
  description: 'Columns of flickering glyphs falling, each led by a bright head; columns near the pointer glow, holding floods it.',
  controller: { create: 'createCodeRain', from: '@uispace/pro/code-rain', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'code-rain', ref: 'root' }, [
    el('canvas', { 'data-slot': 'code-rain-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'code-rain-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to flood</strong>' },
})
