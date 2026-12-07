import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Confetti',
  slug: 'confetti',
  description: 'Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.',
  controller: { create: 'createConfetti', from: '@uiverse/core/confetti', types: [] },
  props: [{ name: 'colors', type: 'string[]', sync: 'setColors', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('span', { 'data-slot': 'confetti', ref: 'root' }, [
    el('canvas', { 'data-slot': 'confetti-canvas', 'aria-hidden': 'true' }),
    slot('default', null),
  ]),
  demo: { content: '<button type="button" data-slot="button" data-variant="solid">Celebrate</button>' },
})
