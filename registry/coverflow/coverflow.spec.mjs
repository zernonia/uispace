import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Coverflow',
  slug: 'coverflow',
  description: 'Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.',
  controller: { create: 'createCoverflow', from: '@uispace/core/coverflow', types: ['CoverflowItem'] },
  props: [{ name: 'items', type: 'CoverflowItem[]', sync: 'setItems' }],
  events: [{ name: 'change', type: '{ item: CoverflowItem; index: number }', option: 'onChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      go: 'Bring a cover to the front by its index.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'coverflow', ref: 'root', tabindex: '0', role: 'group', 'aria-roledescription': 'carousel' }, [
    el('div', { 'data-slot': 'coverflow-stage' }, [
      each('item', 'state.items', 'item.id',
        el('div', { 'data-slot': 'coverflow-item', role: 'group', 'aria-roledescription': 'slide', ':data-id': 'item.id', ':aria-label': 'item.title', '--coverflow-color': 'item.color' }, [
          when('item.image', el('img', { 'data-slot': 'coverflow-image', ':src': 'item.image', alt: '', draggable: 'false', decoding: 'async' })),
          el('span', { 'data-slot': 'coverflow-title' }, [text('item.title')]),
        ])),
    ]),
    el('p', { 'data-slot': 'coverflow-caption', 'aria-live': 'polite' }, [text('state.current.title')]),
  ]),
  demo: { imports: ['covers'], props: { items: 'covers' }, events: { change: '`Now showing ${e.item.title}`' } },
})
