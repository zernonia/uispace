import { defineComponent, el, text, each, when } from '../spec.mjs'

const icon = (...d) => el('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, d.map((x) => el('path', { d: x })))

export default defineComponent({
  name: 'DataGrid',
  slug: 'data-grid',
  description: 'A spreadsheet for your rows: edit in place, copy and paste with Excel, sort, resize and pin columns, undo. Ten thousand rows scroll like ten.',
  controller: { create: 'createDataGrid', from: '@uispace/core/data-grid', types: ['GridColumn', 'GridRow', 'GridChange'] },
  props: [
    { name: 'columns', type: 'GridColumn[]', sync: 'setColumns' },
    { name: 'rows', type: 'GridRow[]', sync: 'setRows' },
    // The field that names a row; "id" when left out.
    { name: 'rowKey', type: 'string', sync: 'setRowKey', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'height', type: 'number', sync: 'setHeight', optional: true },
  ],
  events: [
    { name: 'rowsChange', type: '{ rows: GridRow[]; changes: GridChange[] }', option: 'onRowsChange' },
    { name: 'sort', type: "{ column: string | null; direction: 'ascending' | 'descending' | null }", option: 'onSort' },
  ],
  slots: [],
  agent: {
    actions: {
      sortBy: 'Sort by a column: pass its id. Again reverses, a third time clears.',
      pin: 'Pin or unpin a column at the left: pass its id.',
      setCell: 'Set one cell: pass the row’s key, the column’s id and the value as text.',
      undo: 'Take back the last change.',
      redo: 'Do it again.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'data-grid', ref: 'root', '--height': 'state.height' }, [
    el('div', { 'data-slot': 'data-grid-view', role: 'grid', tabindex: '0', ':aria-label': 'state.label', ':aria-rowcount': 'state.rowCount', ':aria-colcount': 'state.colCount', ':aria-activedescendant': 'state.active', 'aria-multiselectable': 'true' }, [
      el('div', { 'data-slot': 'data-grid-heads', role: 'row', ':aria-rowindex': '1', '--wide': 'state.wide' }, [
        el('span', { 'data-slot': 'data-grid-side', 'aria-hidden': 'true' }),
        each('h', 'state.heads', 'h.id', el('div', { 'data-slot': 'data-grid-head', role: 'columnheader', ':aria-colindex': 'h.col', ':aria-sort': 'h.sort', ':data-pinned': "h.pin ? '' : undefined", ':data-last': "h.last ? '' : undefined", ':data-type': 'h.type', ':data-lit': "h.lit ? '' : undefined", '--x': 'h.x', '--w': 'h.w' }, [
          el('button', { type: 'button', 'data-slot': 'data-grid-sort', tabindex: '-1', '@click': 'controller.sortBy(h.id)' }, [el('span', {}, [text('h.label')]), icon('M8 3v10', 'm4.5 9.5 3.5 3.5 3.5-3.5')]),
          el('button', { type: 'button', 'data-slot': 'data-grid-pin', tabindex: '-1', ':aria-label': 'h.pinLabel', ':aria-pressed': "h.pin ? 'true' : 'false'", '@click': 'controller.pin(h.id)' }, [icon('M5.5 2.5h5l-.7 4 2 2.2H4.200l2-2.200z', 'M8 8.700V13.500')]),
          el('span', { 'data-slot': 'data-grid-resize', 'aria-hidden': 'true', ':data-id': 'h.id', ':data-on': "h.resizing ? '' : undefined" }),
        ])),
      ]),
      el('div', { 'data-slot': 'data-grid-rows', role: 'rowgroup', '--wide': 'state.wide', '--tall': 'state.tall' }, [
        each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'data-grid-row', role: 'row', ':aria-rowindex': 'r.aria', ':data-r': 'r.r', ':data-lit': "r.lit ? '' : undefined", '--y': 'r.y' }, [
          el('span', { 'data-slot': 'data-grid-side', 'aria-hidden': 'true' }, [text('r.n')]),
          each('c', 'r.cells', 'c.id', el('div', { 'data-slot': 'data-grid-cell', role: 'gridcell', ':id': 'c.dom', ':aria-colindex': 'c.col', ':aria-label': 'c.aria', ':aria-readonly': "c.locked ? 'true' : undefined", ':aria-selected': "c.active || c.inside ? 'true' : 'false'", ':data-type': 'c.type', ':data-pinned': "c.pin ? '' : undefined", ':data-last': "c.last ? '' : undefined", ':data-active': "c.active ? '' : undefined", ':data-inside': "c.inside ? '' : undefined", ':data-flash': 'c.flash', ':data-tint': "c.tint ? '' : undefined", '--c': 'c.tint', '--x': 'c.x', '--w': 'c.w' }, [
            when("c.type === 'check'", el('span', { 'data-slot': 'data-grid-check', ':data-on': "c.on ? '' : undefined", 'aria-hidden': 'true' }, [icon('m3.5 8.5 3 3 6-6.500')]), el('span', { 'data-slot': 'data-grid-text' }, [text('c.text')])),
          ])),
        ])),
        when("state.editor?.kind === 'input'", el('input', { 'data-slot': 'data-grid-editor', ':type': 'state.editor?.type', ':aria-label': 'state.editor?.label', ':data-pinned': "state.editor?.pin ? '' : undefined", autocomplete: 'off', '--x': 'state.editor?.x', '--y': 'state.editor?.y', '--w': 'state.editor?.w' })),
        when("state.editor?.kind === 'choice'", el('select', { 'data-slot': 'data-grid-editor', ':aria-label': 'state.editor?.label', '--x': 'state.editor?.x', '--y': 'state.editor?.y', '--w': 'state.editor?.w' }, [
          each('o', 'state.choices', 'o.value', el('option', { ':value': 'o.value' }, [text('o.label')])),
        ])),
      ]),
    ]),
    el('footer', { 'data-slot': 'data-grid-foot' }, [
      el('span', {}, [text('state.count')]),
      el('p', { 'data-slot': 'data-grid-said', 'aria-live': 'polite' }, [text('state.said')]),
      el('dl', { 'data-slot': 'data-grid-stats' }, [
        each('s', 'state.stats', 's.id', el('div', {}, [el('dt', {}, [text('s.label')]), el('dd', {}, [text('s.value')])])),
      ]),
    ]),
  ]),
  demo: {
    imports: ['orderColumns', 'manyOrders'],
    props: { columns: 'orderColumns', rows: 'manyOrders', label: "'Orders'", height: '430' },
    events: { rowsChange: '`${e.changes.length} changed: ${e.changes[0].column} is now ${e.changes[0].to}`', sort: "e.column ? `Sorted by ${e.column}, ${e.direction}` : 'Back to the first order'" },
  },
})
