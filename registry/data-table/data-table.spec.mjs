import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'DataTable',
  slug: 'data-table',
  description: 'A table sortable by any column (again to reverse, again to clear); rows glide to their new places.',
  controller: { create: 'createDataTable', from: '@uispace/core/data-table', types: ['TableColumn', 'TableRow'] },
  props: [
    { name: 'columns', type: 'TableColumn[]', sync: 'setColumns' },
    { name: 'rows', type: 'TableRow[]', sync: 'setRows' },
  ],
  events: [{ name: 'sort', type: "{ key: string | null; direction: 'ascending' | 'descending' | null }", option: 'onSort' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      sort: 'Sort by a column: pass its key. Again reverses, a third time clears.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'data-table', ref: 'root' }, [
    el('table', { 'data-slot': 'table' }, [
      el('thead', {}, [
        el('tr', {}, [
          each('head', 'state.heads', 'head.key',
            el('th', { scope: 'col', ':aria-sort': 'head.sortable ? head.sort : undefined', ':data-align': 'head.align' }, [
              when('head.sortable',
                el('button', { type: 'button', 'data-slot': 'data-table-sort', ':data-sort': 'head.sort', '@click': 'controller.sort(head.key)' }, [
                  text('head.label'),
                  el('span', { 'data-slot': 'data-table-sort-icon', 'aria-hidden': 'true' }),
                ]),
                el('span', {}, [text('head.label')])),
            ])),
        ]),
      ]),
      el('tbody', {}, [
        each('line', 'state.lines', 'line.id',
          el('tr', { ':data-id': 'line.id' }, [
            each('cell', 'line.cells', 'cell.key', el('td', { ':data-align': 'cell.align' }, [text('cell.text')])),
          ])),
      ]),
    ]),
  ]),
  demo: { imports: ['tableColumns', 'tableRows'], props: { columns: 'tableColumns', rows: 'tableRows' }, events: { sort: "e.key ? `Sorted by ${e.key}, ${e.direction}` : 'Unsorted'" } },
})
