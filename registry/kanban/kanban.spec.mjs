import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Kanban',
  slug: 'kanban',
  description: 'Columns of cards you drag within and between columns; the others make room with a spring. Space and arrows work too.',
  controller: { create: 'createKanban', from: '@uispace/core/kanban', types: ['KanbanColumn', 'KanbanCard'] },
  props: [{ name: 'columns', type: 'KanbanColumn[]', sync: 'setColumns' }],
  events: [{ name: 'move', type: '{ card: KanbanCard; from: string; to: string; index: number }', option: 'onMove' }],
  // Your own card and column header: each gets its card or column (the loops call them c and
  // col, so their names don't hide the slots'). The controller still owns the
  // columns, so dragging and the move event work the same.
  slots: [{ name: 'card', arg: { name: 'card', type: 'KanbanCard' } }, { name: 'header', arg: { name: 'column', type: 'KanbanColumn' } }],
  mount: 'root',
  template: el('div', { 'data-slot': 'kanban', ref: 'root' }, [
    each('col', 'state.columns', 'col.id',
      el('section', { 'data-slot': 'kanban-column', ':data-id': 'col.id', ':aria-label': 'col.title' }, [
        el('header', { 'data-slot': 'kanban-column-head' }, [
          slot('header', 'col', [
            el('span', {}, [text('col.title')]),
            el('span', { 'data-slot': 'kanban-count' }, [text('col.cards.length')]),
          ]),
        ]),
        el('div', { 'data-slot': 'kanban-cards' }, [
          each('c', 'col.cards', 'c.id',
            el('div', { 'data-slot': 'kanban-card', tabindex: '0', role: 'button', ':data-id': 'c.id', ':data-dragging': "state.dragging === c.id ? '' : undefined", ':data-lifted': "state.lifted === c.id ? '' : undefined", ':aria-pressed': "state.lifted === c.id ? 'true' : 'false'" }, [
              slot('card', 'c', [
                when('c.image', el('img', { 'data-slot': 'kanban-card-image', ':src': "c.image ?? ''", alt: '', draggable: 'false', decoding: 'async' })),
                el('span', { 'data-slot': 'kanban-card-title' }, [text('c.title')]),
                when('c.tag || c.people', el('span', { 'data-slot': 'kanban-card-foot' }, [
                  when('c.tag', el('span', { 'data-slot': 'kanban-card-tag', ':data-hue': "c.hue === undefined ? undefined : ''", '--hue': 'c.hue ?? 0' }, [text("c.tag ?? ''")])),
                  when('c.people', el('span', { 'data-slot': 'kanban-card-people' }, [
                    each('who', '(c.people ?? [])', 'who.name', el('img', { ':src': "who.src ?? ''", ':alt': 'who.name', draggable: 'false', decoding: 'async' })),
                  ])),
                ])),
              ]),
            ])),
        ]),
      ])),
  ]),
  demo: { imports: ['kanbanColumns'], props: { columns: 'kanbanColumns' }, events: { move: '`${e.card.title} → ${e.to}`' } },
})
