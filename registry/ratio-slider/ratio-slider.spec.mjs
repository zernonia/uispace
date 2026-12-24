import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'RatioSlider',
  slug: 'ratio-slider',
  description: 'One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.',
  controller: { create: 'createRatioSlider', from: '@uispace/core/ratio-slider', types: [] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue', optional: true },
    { name: 'leftLabel', type: 'string', sync: 'setLeftLabel', optional: true },
    { name: 'rightLabel', type: 'string', sync: 'setRightLabel', optional: true },
    { name: 'step', type: 'number', sync: 'setStep', optional: true },
    { name: 'disabled', type: 'boolean', sync: 'setDisabled', optional: true },
    { name: 'sound', type: 'boolean', sync: 'setSound', optional: true },
  ],
  events: [{ name: 'change', type: '{ value: number; left: number; right: number }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      to: 'Set the ratio, 0 to 100.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'ratio-slider', ref: 'root', ':data-disabled': "state.disabled ? '' : undefined", ':data-compact-left': "state.compactLeft ? '' : undefined", ':data-compact-right': "state.compactRight ? '' : undefined" }, [
    el('div', { 'data-slot': 'ratio-slider-bar' }, [
      el('div', { 'data-slot': 'ratio-slider-left' }, [
        el('span', { 'data-slot': 'ratio-slider-label' }, [el('b', {}, [text('state.leftLabel')]), el('small', {}, [text('state.value'), '%'])]),
      ]),
      el('span', { 'data-slot': 'ratio-slider-handle', role: 'slider', ':tabindex': "state.disabled ? -1 : 0", ':aria-disabled': "state.disabled ? 'true' : undefined", ':aria-label': 'state.label', 'aria-valuemin': '0', 'aria-valuemax': '100', ':aria-valuenow': 'state.value', ':aria-valuetext': 'state.valueText' }),
      el('div', { 'data-slot': 'ratio-slider-right' }, [
        el('span', { 'data-slot': 'ratio-slider-label' }, [el('b', {}, [text('state.rightLabel')]), el('small', {}, [text('state.right'), '%'])]),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-coffee', before: '<span class="scene-who"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span>' }, props: { value: '60' }, events: { change: '`${e.left}% / ${e.right}%`' } },
})
