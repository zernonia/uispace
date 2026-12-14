import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'FileTree',
  slug: 'file-tree',
  description: 'Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.',
  controller: { create: 'createFileTree', from: '@uispace/core/file-tree', types: ['FileNode'] },
  props: [{ name: 'items', type: 'FileNode[]', sync: 'setItems' }],
  events: [{ name: 'select', type: '{ id: string; path: string }', option: 'onSelect' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      choose: 'Pick a file: pass its id.',
    },
  },
  mount: 'root',
  template: el('div', { role: 'tree', 'aria-label': 'Files', 'data-slot': 'file-tree', ref: 'root' }, [
    each('row', 'state.rows', 'row.id',
      el('button', { type: 'button', role: 'treeitem', 'data-slot': 'file-tree-row', ':data-id': 'row.id', ':data-kind': "row.folder ? 'folder' : 'file'", ':data-ext': 'row.ext', ':aria-expanded': "row.folder ? (row.open ? 'true' : 'false') : undefined", ':aria-selected': "row.selected ? 'true' : 'false'", ':tabindex': 'row.tabindex', '--depth': 'row.depth', '@click': 'controller.choose(row.id)' }, [
        el('span', { 'data-slot': 'file-tree-icon', 'aria-hidden': 'true' }),
        el('span', { 'data-slot': 'file-tree-name' }, [text('row.name')]),
      ])),
  ]),
  demo: { imports: ['fileNodes'], props: { items: 'fileNodes' }, events: { select: '`Opened ${e.path}`' } },
})
