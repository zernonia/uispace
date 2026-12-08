import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'AspectRatio',
  slug: 'aspect-ratio',
  description: 'Keeps its content at a ratio (16 / 9 by default) at any width.',
  controller: { create: 'createAspectRatio', from: '@uiverse/core/aspect-ratio', types: [] },
  props: [{ name: 'ratio', type: 'number', sync: 'setRatio', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'aspect-ratio', ref: 'root', '--aspect-ratio': 'state.ratio ?? 16 / 9' }, [slot('default', null)]),
  demo: {
    state: { ratio: '16 / 9' },
    props: { ratio: 'ratio' },
    content: '<div class="ratio-demo">16 : 9</div>',
    controls: [{ label: 'Square', set: ['ratio', '1'] }, { label: 'Wide', set: ['ratio', '16 / 9'] }],
  },
})
