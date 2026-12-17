import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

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
  // A UI SDK Tree, flat in the page: the tree holds the whole hierarchy (`items`), so the keyboard
  // (arrows, Home/End, typeahead) and aria-level/setsize come from it; closing brackets come
  // after the last row inside their branch, hidden from assistive tech.
  template: el('div', { 'data-slot': 'json-viewer', ref: 'root' }, [
    prim('Tree', { 'data-part': 'json-viewer-tree', 'aria-label': 'JSON', mode: 'none', ':items': 'state.items', ':expanded': 'state.expanded', '@expandedChange': 'controller.setExpanded($value)' }, [
      each('r', 'state.rows', 'r.id', prim('TreeItem', { 'data-part': 'json-viewer-row', ':value': 'r.path', '--depth': 'r.depth', '--i': 'r.i' }, [
        prim('TreeItemLabel', { 'data-part': 'json-viewer-label' }, [
          when('r.branch',
            prim('TreeItemIndicator', { 'data-part': 'json-viewer-toggle' }),
            el('span', { 'data-part': 'json-viewer-spacer' })),
          when('r.key', el('span', { 'data-part': 'json-viewer-key' }, [text('r.key'), ':'])),
          el('span', { 'data-part': 'json-viewer-value', ':data-type': 'r.type' }, [text('r.value')]),
          when('r.comma', el('span', { 'data-part': 'json-viewer-comma' }, [','])),
        ]),
        // The brackets this row closes, each at its branch's depth.
        each('c', 'r.after', 'c.id', el('div', { 'data-part': 'json-viewer-close', 'aria-hidden': 'true', '--depth': 'c.depth' }, [
          el('span', { 'data-part': 'json-viewer-value', 'data-type': 'close' }, [text('c.value')]),
          when('c.comma', el('span', { 'data-part': 'json-viewer-comma' }, [','])),
        ])),
      ])),
    ]),
  ]),
  demo: { imports: ['jsonSample'], props: { data: 'jsonSample', expand: '2', label: "'response'" } },
})
