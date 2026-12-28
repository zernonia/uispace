import { defineComponent, el, text, each, when } from '../spec.mjs'

const half = (name, extra = {}) => el('span', { 'data-slot': `flip-counter-${name}`, ...extra })
const leaf = () => el('span', { 'data-slot': 'flip-counter-leaf' }, [half('front'), half('back')])

export default defineComponent({
  name: 'FlipCounter',
  slug: 'flip-counter',
  description: 'A number on split-flap cards. Change it and every digit falls through the ones in between, several cards in the air at once. Or give it a date, and it counts down the days.',
  controller: { create: 'createFlipCounter', from: '@uispace/core/flip-counter', types: ['FlipUnits'] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue', optional: true },
    // The number to start from, and count up from once it is in view.
    { name: 'from', type: 'number', sync: 'setFrom', optional: true },
    // A countdown: when it ends, in milliseconds.
    { name: 'to', type: 'number', sync: 'setTo', optional: true },
    // Or counting up: when it began.
    { name: 'since', type: 'number', sync: 'setSince', optional: true },
    { name: 'offset', type: 'number', sync: 'setOffset', optional: true },
    { name: 'digits', type: 'number', sync: 'setDigits', optional: true },
    { name: 'decimals', type: 'number', sync: 'setDecimals', optional: true },
    { name: 'leading', type: 'string', sync: 'setLeading', optional: true },
    { name: 'trailing', type: 'string', sync: 'setTrailing', optional: true },
    { name: 'separator', type: 'string', sync: 'setSeparator', optional: true },
    { name: 'duration', type: 'number', sync: 'setDuration', optional: true },
    { name: 'units', type: 'FlipUnits', sync: 'setUnits', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'done', type: '{ value: number }', option: 'onDone' }],
  slots: [],
  agent: { actions: [] },
  mount: 'root',
  template: el('div', { 'data-slot': 'flip-counter', ref: 'root', ':role': "state.timer ? 'timer' : undefined", ':data-timer': "state.timer ? '' : undefined" }, [
    el('span', { 'data-slot': 'sr-only' }, [text('state.said')]),
    when('state.leading', el('span', { 'data-slot': 'flip-counter-affix', 'aria-hidden': 'true' }, [text('state.leading')])),
    each('g', 'state.groups', 'g.key', el('span', { 'data-slot': 'flip-counter-group', 'aria-hidden': 'true' }, [
      el('span', { 'data-slot': 'flip-counter-cells' }, [
        each('c', 'g.cells', 'c.key', el('span', { 'data-slot': 'flip-counter-place', ':data-idle': "c.idle ? '' : undefined", ':data-digit': "c.digit ? '' : undefined" }, [
          when('c.digit', el('span', { 'data-slot': 'flip-counter-cell', ':data-cell': 'c.id' }, [half('top', { ':data-char': 'c.first' }), half('bottom', { ':data-char': 'c.first' }), leaf(), leaf(), leaf()])),
          when('!c.digit', el('span', { 'data-slot': 'flip-counter-sign' }, [text('c.char')])),
        ])),
      ]),
      when('g.label', el('small', { 'data-slot': 'flip-counter-label' }, [text('g.label')])),
    ])),
    when('state.trailing', el('span', { 'data-slot': 'flip-counter-affix', 'aria-hidden': 'true' }, [text('state.trailing')])),
  ]),
  demo: {
    scene: { class: 'scene-flips', before: '<span class="scene-who"><b>For the new lifeboat</b><small>Raised so far, by 312 people</small></span>' },
    state: { raised: '18460' },
    props: { value: 'raised', from: '16900', leading: "'€'", label: "'Raised so far'" },
    controls: [
      { label: 'Give €5', set: ['raised', 'raised + 5'] },
      { label: 'Give €250', set: ['raised', 'raised + 250'] },
      { label: 'Start again', set: ['raised', '18460'] },
    ],
  },
})
