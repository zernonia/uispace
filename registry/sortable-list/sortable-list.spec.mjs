import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'SortableList',
  slug: 'sortable-list',
  description: 'Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.',
  // flush: after reordering, the rows are measured in their new places.
  controller: { create: 'createSortableList', from: '@uispace/core/sortable-list', types: ['SortableItem'], flush: true },
  props: [{ name: 'items', type: 'SortableItem[]', sync: 'setItems' }],
  events: [{ name: 'reorder', type: '{ items: SortableItem[]; item: SortableItem; from: number; to: number }', option: 'onReorder' }],
  slots: [],
  mount: 'root',
  template: el('ul', { 'data-slot': 'sortable-list', ref: 'root' }, [
    each('item', 'state.items', 'item.id',
      el('li', { 'data-slot': 'sortable-item', ':data-id': 'item.id' }, [
        el('button', { type: 'button', 'data-slot': 'sortable-handle', ':aria-label': "'Move ' + item.label + ' (Alt+Arrow keys)'" }),
        when('item.image', el('img', { 'data-slot': 'sortable-image', ':src': "item.image ?? ''", alt: '', draggable: 'false', decoding: 'async' })),
        el('span', { 'data-slot': 'sortable-label' }, [text('item.label')]),
        when('item.meta', el('span', { 'data-slot': 'sortable-meta' }, [text("item.meta ?? ''")])),
      ])),
  ]),
  demo: { imports: ['tracksList'], props: { items: 'tracksList' }, events: { reorder: '`Moved ${e.item.label} to ${e.to + 1}`' } },
})
