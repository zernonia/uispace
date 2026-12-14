import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'BlossomPicker',
  slug: 'blossom-picker',
  description: 'A colour picker that opens like a flower: pick a petal, then shade it lighter or darker on the arc beside it.',
  controller: { create: 'createBlossomPicker', from: '@uispace/core/blossom-picker', types: [] },
  props: [
    { name: 'hues', type: 'number[]', sync: 'setHues', optional: true },
    { name: 'pastels', type: 'number[]', sync: 'setPastels', optional: true },
    { name: 'selected', type: 'number', sync: 'setSelected', optional: true },
    { name: 'shade', type: 'number', sync: 'setShade', optional: true },
    { name: 'closed', type: 'boolean', sync: 'setClosed', optional: true },
  ],
  events: [
    { name: 'change', type: '{ color: string; hex: string; index: number; shade: number }', option: 'onChange' },
    { name: 'openChange', type: '{ open: boolean }', option: 'onOpenChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pick: 'Pick a colour by its petal index (outer petals first).',
      shadeTo: 'Set the shade from 0 (lightest) to 100 (darkest).',
      toggle: 'Fold the petals shut or open them: pass true to open, false to close, nothing to switch.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'blossom-picker', ref: 'root', '--blossom': 'state.color', '--blossom-base': 'state.base', '--blossom-light': 'state.light', '--blossom-dark': 'state.dark', '--blossom-thumb': 'state.thumb', ':data-closed': "state.open ? undefined : ''" }, [
    el('div', { 'data-slot': 'blossom-picker-flower', role: 'radiogroup', 'aria-label': 'Colour' }, [
      each('x', 'state.petals', 'x.id', el('button', { ':aria-hidden': "state.open ? undefined : 'true'", type: 'button', 'data-slot': 'blossom-picker-petal', role: 'radio', ':data-ring': 'x.ring', '--angle': 'x.angle', '--petal': 'x.color', '--din': 'x.din', '--dout': 'x.dout', ':aria-checked': "x.on ? 'true' : 'false'", ':aria-label': 'x.label', ':title': 'x.label', ':tabindex': 'x.tab', '@click': 'controller.pick(x.i)' })),
    ]),
    el('button', { type: 'button', 'data-slot': 'blossom-picker-center', ':aria-expanded': "state.open ? 'true' : 'false'", ':aria-label': 'state.toggleLabel', '@click': 'controller.toggle()' }),
    el('div', { 'data-slot': 'blossom-picker-arc' }, [
      el('span', { 'data-slot': 'blossom-picker-thumb', role: 'slider', ':tabindex': 'state.open ? 0 : -1', ':aria-hidden': "state.open ? undefined : 'true'", 'aria-label': 'Shade', 'aria-valuemin': '0', 'aria-valuemax': '100', ':aria-valuenow': 'state.shade', ':aria-valuetext': 'state.shadeText', 'aria-orientation': 'vertical' }),
    ]),
    el('output', { 'data-slot': 'blossom-picker-value', 'aria-live': 'polite' }, [
      el('span', { 'aria-hidden': 'true' }),
      el('b', {}, [text('state.hex')]),
      el('small', {}, [text('state.name'), ' · ', text('state.shadeText')]),
    ]),
  ]),
  demo: { events: { change: '`${e.hex} (petal ${e.index}, shade ${e.shade})`' } },
})
