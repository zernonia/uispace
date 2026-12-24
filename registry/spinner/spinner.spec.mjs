import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'Spinner',
  slug: 'spinner',
  description: 'A loading indicator, announced to screen readers by its label.',
  controller: { create: 'createSpinner', from: '@uispace/core/spinner', types: [] },
  props: [
    { name: 'size', type: "'sm' | 'md' | 'lg'", sync: 'setSize', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { role: 'status', 'data-slot': 'spinner', ref: 'root', ':data-size': "state.size ?? 'md'" }, [
    el('span', { 'data-slot': 'spinner-ring', 'aria-hidden': 'true' }),
    el('span', { 'data-slot': 'spinner-label' }, [text("state.label ?? 'Loading…'")]),
  ]),
  demo: { scene: { class: 'scene-deploy scene-upload', before: '<img class="scene-cover" alt="" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span class="scene-who"><b>Uploading 24 photos</b><small>Kyoto album · 9 left</small></span>' }, state: { size: "'md'" }, props: { size: 'size' }, controls: [{ label: 'Size', set: ['size', "size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm'"] }] },
})
