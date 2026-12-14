import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'JsonViewer',
  slug: 'json-viewer',
  description: 'A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.',
  controller: { create: 'createJsonViewer', from: '@uispace/core/json-viewer', types: [] },
  props: [
    { name: 'data', type: 'unknown', sync: 'setData' },
    // How many levels start open.
    { name: 'expand', type: 'number', sync: 'setExpand', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Fold or unfold a node: pass its path.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'json-viewer', ref: 'root', role: 'tree', 'aria-label': 'JSON' }, [
    each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'json-viewer-row', ':role': "r.close ? 'none' : 'treeitem'", ':aria-expanded': "r.branch ? (r.open ? 'true' : 'false') : undefined", '--depth': 'r.depth', '--i': 'r.i' }, [
      when('r.branch',
        el('button', { type: 'button', 'data-slot': 'json-viewer-toggle', ':aria-label': "r.open ? 'Fold' : 'Unfold'", ':data-open': "r.open ? '' : undefined", '@click': 'controller.toggle(r.path)' }),
        el('span', { 'data-slot': 'json-viewer-spacer' })),
      when('r.key', el('span', { 'data-slot': 'json-viewer-key' }, [text('r.key'), ':'])),
      el('span', { 'data-slot': 'json-viewer-value', ':data-type': 'r.type' }, [text('r.value')]),
      when('r.comma', el('span', { 'data-slot': 'json-viewer-comma' }, [','])),
    ])),
  ]),
  demo: { imports: ['jsonSample'], props: { data: 'jsonSample', expand: '2', label: "'response'" } },
})
