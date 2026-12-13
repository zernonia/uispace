import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HoverPreview',
  slug: 'hover-preview',
  description: 'A list whose rows show a preview card that trails the pointer and leans with its speed.',
  controller: { create: 'createHoverPreview', from: '@uispace/core/hover-preview', types: ['PreviewItem'] },
  props: [{ name: 'items', type: 'PreviewItem[]', sync: 'setItems' }],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'hover-preview', ref: 'root' }, [
    el('ul', { 'data-slot': 'hover-preview-list' }, [
      each('item', 'state.items', 'item.id',
        el('li', { 'data-slot': 'hover-preview-item', ':data-id': 'item.id', ':data-active': "state.active?.id === item.id ? '' : undefined" }, [
          el('span', { 'data-slot': 'hover-preview-title' }, [text('item.title')]),
          when('item.meta', el('span', { 'data-slot': 'hover-preview-meta' }, [text('item.meta')])),
        ])),
    ]),
    el('div', { 'data-slot': 'hover-preview-card', 'aria-hidden': 'true', ':data-open': "state.open ? '' : undefined", '--preview-color': 'state.current.color' }, [when('state.current.image', el('img', { 'data-slot': 'hover-preview-image', ':src': 'state.current.image', alt: '', draggable: 'false', decoding: 'async' })), el('span', { 'data-slot': 'hover-preview-label' }, [text('state.current.title')])]),
  ]),
  demo: { imports: ['projects'], props: { items: 'projects' } },
})
