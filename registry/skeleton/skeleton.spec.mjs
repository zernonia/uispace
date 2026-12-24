import { defineComponent, el, slot, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Skeleton',
  slug: 'skeleton',
  description: 'A shimmering placeholder shaped like what is loading; the real content fades in when it arrives.',
  controller: { create: 'createSkeleton', from: '@uispace/core/skeleton', types: [] },
  props: [
    { name: 'loading', type: 'boolean', sync: 'setLoading', optional: true },
    { name: 'lines', type: 'number', sync: 'setLines', optional: true },
    { name: 'avatar', type: 'boolean', sync: 'setAvatar', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'skeleton-block', ref: 'root', ':aria-busy': "state.loading ? 'true' : 'false'" }, [
    when('state.loading',
      el('div', { 'data-slot': 'skeleton-placeholder', 'aria-hidden': 'true' }, [
        when('state.avatar', el('span', { 'data-slot': 'skeleton', 'data-shape': 'circle' })),
        el('div', { 'data-slot': 'skeleton-lines' }, [
          each('bar', 'state.bars', 'bar.id', el('span', { 'data-slot': 'skeleton', '--skeleton-width': 'bar.width' })),
        ]),
      ]),
      el('div', { 'data-slot': 'skeleton-content' }, [slot('default', null)])),
  ]),
  demo: {
    scene: { class: 'scene-steps' },
    state: { loading: 'true' },
    props: { loading: 'loading', lines: '3', avatar: 'true' },
    content: '<div class="skeleton-demo"><span class="skeleton-demo-avatar" data-who="maya"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div>',
    controls: [{ label: 'Toggle loading', set: ['loading', '!loading'] }],
  },
})
