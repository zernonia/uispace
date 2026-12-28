import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Lightbox',
  slug: 'lightbox',
  description: 'A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.',
  // flush: opening measures the photo right after it renders.
  controller: { create: 'createLightbox', from: '@uispace/core/lightbox', types: ['LightboxItem'], flush: true },
  props: [{ name: 'items', type: 'LightboxItem[]', sync: 'setItems' }],
  events: [{ name: 'openChange', type: '{ item: LightboxItem; open: boolean }', option: 'onOpenChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Open one item large: pass its id.',
      close: 'Close the lightbox.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'lightbox', ref: 'root' }, [
    el('div', { 'data-slot': 'lightbox-grid' }, [
      each('item', 'state.items', 'item.id',
        el('div', { 'data-slot': 'lightbox-cell', ':data-id': 'item.id' }, [
          // The open photo takes the tile's place, so its tile leaves the page meanwhile.
          when('!state.isOpen || state.current.id !== item.id',
            el('button', { type: 'button', 'data-slot': 'lightbox-tile', ':aria-label': 'item.title', '--lightbox-color': 'item.color', '@click': 'controller.open(item.id)' }, [
              when('item.src', el('img', { ':src': 'item.src', alt: '', draggable: 'false' })),
            ])),
        ])),
    ]),
    when('state.isOpen',
      el('div', { 'data-slot': 'lightbox-overlay', role: 'dialog', 'aria-modal': 'true', ':aria-label': 'state.current.title' }, [
        el('div', { 'data-slot': 'lightbox-backdrop', 'aria-hidden': 'true', '@click': 'controller.close()' }),
        el('figure', { 'data-slot': 'lightbox-photo', '--lightbox-color': 'state.current.color' }, [
          when('state.current.src', el('img', { ':src': 'state.current.src', ':alt': 'state.current.title', draggable: 'false' })),
          el('figcaption', { 'data-slot': 'lightbox-caption' }, [text('state.current.title')]),
        ]),
        el('button', { type: 'button', 'data-slot': 'lightbox-close', 'aria-label': 'Close', '@click': 'controller.close()' }, ['×']),
      ])),
  ]),
})
