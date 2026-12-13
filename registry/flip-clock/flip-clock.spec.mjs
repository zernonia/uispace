import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'FlipClock',
  slug: 'flip-clock',
  description: 'Split-flap digits for the time (or a countdown); each digit flips down when it changes.',
  controller: { create: 'createFlipClock', from: '@uispace/core/flip-clock', types: [] },
  // Count down to this moment (ms since epoch) instead of showing the time.
  props: [{ name: 'to', type: 'number', sync: 'setTo', optional: true }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'flip-clock', ref: 'root', role: 'timer', ':aria-label': 'state.label' }, [
    each('group', 'state.groups', 'group.key',
      el('span', { 'data-slot': 'flip-clock-group', 'aria-hidden': 'true' }, [
        each('d', 'group.digits', 'd.key',
          el('span', { 'data-slot': 'flip-clock-digit' }, [
            el('span', { 'data-slot': 'flip-clock-top' }, [text('d.digit')]),
            el('span', { 'data-slot': 'flip-clock-bottom' }, [text('d.previous')]),
            el('span', { 'data-slot': 'flip-clock-flap-top' }, [text('d.previous')]),
            el('span', { 'data-slot': 'flip-clock-flap-bottom' }, [text('d.digit')]),
          ])),
      ])),
  ]),
  demo: {},
})
