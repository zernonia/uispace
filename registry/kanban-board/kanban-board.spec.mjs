import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import AvatarStack from '../avatar-stack/avatar-stack.spec.mjs'
import Kanban from '../kanban/kanban.spec.mjs'

export default defineComponent({
  name: 'KanbanBoard',
  slug: 'kanban-board',
  block: 'Productivity',
  description: 'A project board: the people on it, a count per column and how much is done, and the kanban itself.',
  controller: { create: 'createKanbanBoard', from: '@uispace/core/blocks/kanban-board', types: ['KanbanColumn', 'Avatar'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'columns', type: 'KanbanColumn[]', sync: 'setColumns' },
    { name: 'people', type: 'Avatar[]', sync: 'setPeople', optional: true },
  ],
  events: [
    { name: 'move', type: '{ card: string; from: string; to: string }', option: 'onMove' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      move: 'Move a card: pass the card id, the column it is in and the column it goes to.',
    },
  },
  mount: 'root',
  template: section('kanban-board', [
    head(),
    el('div', { 'data-slot': 'kanban-board-bar' }, [
      use(AvatarStack, { ':items': 'state.people', ':max': '4' }),
      el('ul', {}, [each('c', 'state.summary', 'c.id', el('li', {}, [text('c.title'), el('b', {}, [text('c.count')])]))]),
      el('div', { 'data-slot': 'kanban-board-done' }, [el('span', { 'data-slot': 'block-meter', '--used': 'state.done', 'aria-hidden': 'true' }, [el('i')]), el('small', {}, [text('state.doneText')])]),
    ]),
    use(Kanban, { ':columns': 'state.columns', '@move': 'controller.move($event.card.title, $event.from, $event.to)' }),
    el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.last')]),
  ]),
  demo: { imports: ['kanbanColumns', 'boardPeople'], props: { heading: "'Sprint 14'", subheading: "'Drag cards between columns.'", columns: 'kanbanColumns', people: 'boardPeople' }, events: { move: '`${e.card}: ${e.from} → ${e.to}`' } },
})
