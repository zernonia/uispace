import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'SplitFlap',
  slug: 'split-flap',
  description: 'An old station departures board: every letter falls through the ones before it until it finds its own.',
  controller: { create: 'createSplitFlap', from: '@uispace/core/split-flap', types: [] },
  props: [
    { name: 'lines', type: 'string[]', sync: 'setLines' },
    { name: 'columns', type: 'number', sync: 'setColumns', optional: true },
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'settle', type: 'object', option: 'onSettle' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'split-flap', ref: 'root', role: 'group', ':aria-label': 'state.label', '--cols': 'state.columns' }, [
    el('p', { 'data-slot': 'sr-only', 'aria-live': 'polite' }, [text('state.text')]),
    each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'split-flap-row', 'aria-hidden': 'true' }, [
      each('c', 'r.cells', 'c.id', el('span', { 'data-slot': 'split-flap-cell', ':data-cell': 'c.id' }, [el('i', { 'data-half': 'top' }), el('i', { 'data-half': 'bottom' }), el('i', { 'data-half': 'top', 'data-leaf': 'fall' }), el('i', { 'data-half': 'bottom', 'data-leaf': 'land' })])),
    ])),
  ]),
  demo: {
    imports: ['boards'],
    state: { at: '0' },
    props: { lines: 'boards[at]', label: "'Departures'" },
    controls: [{ label: 'Next departures', set: ['at', 'at === 0 ? 1 : 0'] }],
  },
})
