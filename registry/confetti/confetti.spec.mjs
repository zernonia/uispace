import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Confetti',
  slug: 'confetti',
  description: 'Wrap a button: clicking it bursts confetti from the click, tumbling and falling around it.',
  controller: { create: 'createConfetti', from: '@uispace/core/confetti', types: [] },
  props: [{ name: 'colors', type: 'string[]', sync: 'setColors', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      burst: 'Fire a burst of confetti from the centre.',
    },
  },
  mount: 'root',
  template: el('span', { 'data-slot': 'confetti', ref: 'root' }, [
    el('canvas', { 'data-slot': 'confetti-canvas', hidden: '', 'aria-hidden': 'true' }),
    slot('default', null),
  ]),
  demo: { scene: { class: 'scene-success', before: '<span class="scene-check">✓</span><span class="scene-who"><b>Payment received</b><small>$24 · Team plan, monthly</small></span>' }, content: '<button type="button" data-slot="button" data-variant="solid">Celebrate</button>' },
})
