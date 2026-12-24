import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'AngleSlider',
  slug: 'angle-slider',
  description: 'A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.',
  controller: { create: 'createAngleSlider', from: '@uispace/core/angle-slider', types: [] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue', optional: true },
    { name: 'step', type: 'number', sync: 'setStep', optional: true },
  ],
  events: [{ name: 'valueChange', type: '{ value: number }', option: 'onValueChange' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'angle-slider', ref: 'root', '--angle': "state.value + 'deg'", ':data-dragging': "state.dragging ? '' : undefined" }, [
    el('div', { 'data-slot': 'angle-slider-dial' }, [
      el('span', { 'data-slot': 'angle-slider-arc', 'aria-hidden': 'true' }),
      el('span', { 'data-slot': 'angle-slider-hand' }, [
        el('span', { role: 'slider', tabindex: '0', 'data-slot': 'angle-slider-thumb', 'aria-label': 'Angle', 'aria-valuemin': '0', 'aria-valuemax': '359', ':aria-valuenow': 'state.value', ':aria-valuetext': "state.value + ' degrees'" }),
      ]),
      el('span', { 'data-slot': 'angle-slider-value' }, [text('state.value'), '°']),
    ]),
  ]),
  demo: { scene: { class: 'scene-ring', before: '<span class="scene-who"><b>Wind direction</b><small>Blowing from the north-east</small></span>' }, props: { value: '45', step: '1' }, events: { valueChange: '`${e.value}°`' } },
})
