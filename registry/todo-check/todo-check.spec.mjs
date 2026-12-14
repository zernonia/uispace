import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'TodoCheck',
  slug: 'todo-check',
  description: 'A checklist: ticks draw themselves and a line sweeps through finished items.',
  controller: { create: 'createTodoCheck', from: '@uispace/core/todo-check', types: ['Todo'] },
  props: [{ name: 'items', type: 'Todo[]', sync: 'setItems' }],
  events: [{ name: 'toggle', type: '{ item: Todo; done: boolean }', option: 'onToggle' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Tick or untick an item: pass its id.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'todo-check', ref: 'root' }, [
    el('ul', { 'data-slot': 'todo-check-list' }, [
      each('item', 'state.items', 'item.id',
        el('li', { 'data-slot': 'todo-check-item', ':data-done': "item.done ? '' : undefined" }, [
          el('button', { type: 'button', role: 'checkbox', 'data-slot': 'todo-check-box', ':aria-checked': "item.done ? 'true' : 'false'", ':aria-label': 'item.label', '@click': 'controller.toggle(item.id)' }),
          el('span', { 'data-slot': 'todo-check-label' }, [text('item.label')]),
        ])),
    ]),
    el('p', { 'data-slot': 'todo-check-summary', 'aria-live': 'polite' }, [text('state.summary')]),
  ]),
  demo: { imports: ['todos'], props: { items: 'todos' }, events: { toggle: "`${e.item.label}: ${e.done ? 'done' : 'to do'}`" } },
})
