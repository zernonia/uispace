import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'CompareSlider',
  slug: 'compare-slider',
  description: 'Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.',
  controller: { create: 'createCompareSlider', from: '@uiverse/core/compare-slider', types: [] },
  props: [{ name: 'position', type: 'number', sync: 'setPosition', optional: true }],
  events: [{ name: 'change', type: '{ position: number }', option: 'onChange' }],
  slots: [{ name: 'before' }, { name: 'after' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'compare-slider', ref: 'root', tabindex: '0', role: 'slider', 'aria-label': 'Before and after', 'aria-valuemin': '0', 'aria-valuemax': '100', ':aria-valuenow': 'state.rounded', ':aria-valuetext': 'state.label' }, [
    el('div', { 'data-slot': 'compare-slider-after' }, [slot('after', null)]),
    el('div', { 'data-slot': 'compare-slider-before' }, [slot('before', null)]),
    el('span', { 'data-slot': 'compare-slider-handle', 'aria-hidden': 'true' }),
  ]),
  demo: {
    slots: {
      before: '<div class="compare-demo compare-demo-before"><b>Before</b></div>',
      after: '<div class="compare-demo compare-demo-after"><b>After</b></div>',
    },
  },
})
