import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PinList',
  slug: 'pin-list',
  description: 'Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.',
  controller: { create: 'createPinList', from: '@uispace/core/pin-list', types: ['PinItem'] },
  props: [{ name: 'items', type: 'PinItem[]', sync: 'setItems' }],
  events: [{ name: 'pinChange', type: '{ item: PinItem; pinned: boolean }', option: 'onPinChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Pin or unpin an item: pass its id.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'pin-list', ref: 'root' }, [
    when('state.pinned.length', el('p', { 'data-slot': 'pin-list-heading' }, ['Pinned'])),
    el('ul', { 'data-slot': 'pin-list-group', 'data-group': 'pinned' }, [
      each('item', 'state.pinned', 'item.id',
        el('li', { 'data-slot': 'pin-list-item', ':data-id': 'item.id', 'data-pinned': '' }, [
          el('div', { 'data-slot': 'pin-list-text' }, [el('b', {}, [text('item.title')]), el('small', {}, [text("item.meta ?? ''")])]),
          el('button', { type: 'button', 'data-slot': 'pin-list-pin', 'aria-pressed': 'true', ':aria-label': "'Unpin ' + item.title", '@click': 'controller.toggle(item.id)' }),
        ])),
    ]),
    el('p', { 'data-slot': 'pin-list-heading' }, ['All']),
    el('ul', { 'data-slot': 'pin-list-group', 'data-group': 'rest' }, [
      each('item', 'state.rest', 'item.id',
        el('li', { 'data-slot': 'pin-list-item', ':data-id': 'item.id' }, [
          el('div', { 'data-slot': 'pin-list-text' }, [el('b', {}, [text('item.title')]), el('small', {}, [text("item.meta ?? ''")])]),
          el('button', { type: 'button', 'data-slot': 'pin-list-pin', 'aria-pressed': 'false', ':aria-label': "'Pin ' + item.title", '@click': 'controller.toggle(item.id)' }),
        ])),
    ]),
  ]),
  demo: { imports: ['pinItems'], props: { items: 'pinItems' }, events: { pinChange: "`${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`" } },
})
