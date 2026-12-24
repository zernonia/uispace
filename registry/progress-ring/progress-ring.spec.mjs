import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'ProgressRing',
  slug: 'progress-ring',
  description: 'A circular meter whose arc springs to the value while the number counts along.',
  controller: { create: 'createProgressRing', from: '@uispace/core/progress-ring', types: [] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue' },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'progress-ring', ref: 'root', role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': '0', ':aria-valuemax': 'state.max', ':aria-valuenow': 'state.value' }, [
    el('span', { 'data-slot': 'progress-ring-value' }, [text('state.label')]),
  ]),
  demo: { scene: { class: 'scene-ring', before: '<span class="scene-who"><b>Reading goal</b><small>12 books this year</small></span>' }, state: { value: '42' }, props: { value: 'value' }, controls: [{ label: 'Shuffle', set: ['value', 'Math.round(Math.random() * 100)'] }] },
})
