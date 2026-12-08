import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Kanban',
  slug: 'kanban',
  description: 'Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.',
  controller: { create: 'createKanban', from: '@uiverse/core/kanban', types: ['KanbanColumn', 'KanbanCard'] },
  props: [{ name: 'columns', type: 'KanbanColumn[]', sync: 'setColumns' }],
  events: [{ name: 'move', type: '{ card: KanbanCard; from: string; to: string; index: number }', option: 'onMove' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'kanban', ref: 'root' }, [
    each('column', 'state.columns', 'column.id',
      el('section', { 'data-slot': 'kanban-column', ':data-id': 'column.id', ':aria-label': 'column.title' }, [
        el('header', { 'data-slot': 'kanban-column-head' }, [
          el('span', {}, [text('column.title')]),
          el('span', { 'data-slot': 'kanban-count' }, [text('column.cards.length')]),
        ]),
        el('div', { 'data-slot': 'kanban-cards' }, [
          each('card', 'column.cards', 'card.id',
            el('div', { 'data-slot': 'kanban-card', tabindex: '0', role: 'button', ':data-id': 'card.id', ':aria-label': 'card.title', ':data-dragging': "state.dragging === card.id ? '' : undefined", ':data-lifted': "state.lifted === card.id ? '' : undefined", ':aria-pressed': "state.lifted === card.id ? 'true' : 'false'" }, [
              el('span', { 'data-slot': 'kanban-card-title' }, [text('card.title')]),
              when('card.tag', el('span', { 'data-slot': 'kanban-card-tag' }, [text("card.tag ?? ''")])),
            ])),
        ]),
      ])),
  ]),
  demo: { imports: ['kanbanColumns'], props: { columns: 'kanbanColumns' }, events: { move: '`${e.card.title} → ${e.to}`' } },
})
