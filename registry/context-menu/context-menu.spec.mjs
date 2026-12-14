import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

// The menu's pieces, shared by the ready-made template (items from `items`) and the parts
// (ContextMenuRoot, ContextMenuTarget, ContextMenuItem…) that let people write their own.
const ROOT = (children) => el('div', { 'data-slot': 'context-menu', ref: 'root' }, children)
const TARGET = (children) => el('div', { 'data-slot': 'context-menu-target', tabindex: '0', 'aria-haspopup': 'menu' }, children)
const CONTENT = (children) => when('state.open',
  el('div', { role: 'menu', tabindex: '-1', 'data-slot': 'context-menu-content', '--menu-x': "state.x + 'px'", '--menu-y': "state.y + 'px'" }, children))
const SEPARATOR = el('div', { role: 'separator', 'data-slot': 'context-menu-separator' })

export default defineComponent({
  name: 'ContextMenu',
  slug: 'context-menu',
  description: 'Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.',
  controller: { create: 'createContextMenu', from: '@uispace/core/context-menu', types: ['MenuEntry'] },
  props: [{ name: 'items', type: 'MenuEntry[]', sync: 'setItems', optional: true }],
  events: [{ name: 'select', type: '{ item: MenuEntry }', option: 'onSelect' }],
  slots: [{ name: 'default' }],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Choose a menu item: pass its id.',
      close: 'Close the menu.',
    },
  },
  mount: 'root',
  template: ROOT([
    TARGET([slot('default', null)]),
    CONTENT([
      each('row', 'state.rows', 'row.id',
        el('div', { role: 'none', 'data-slot': 'context-menu-row' }, [
          when('row.separator',
            SEPARATOR,
            el('button', { type: 'button', role: 'menuitem', tabindex: '-1', 'data-slot': 'context-menu-item', ':data-highlighted': "row.highlighted ? '' : undefined", ':data-danger': "row.danger ? '' : undefined", ':disabled': 'row.disabled', '@click': 'controller.select(row.id)', '@pointerenter': 'controller.hover(row.id)' }, [
              el('span', {}, [text("row.label ?? ''")]),
              when('row.shortcut', el('kbd', { 'data-slot': 'context-menu-shortcut' }, [text("row.shortcut ?? ''")])),
            ])),
        ])),
    ]),
  ]),
  // As a primitive: write the items yourself. `select` reports the chosen item's `value` as its id.
  parts: {
    description: 'The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.',
    example: [
      { part: 'Target', text: 'Right-click here' },
      { part: 'Content', children: [
        { part: 'Item', attrs: { value: 'copy' }, text: 'Copy' },
        { part: 'Item', attrs: { value: 'rename' }, text: 'Rename' },
        'Separator',
        { part: 'Item', attrs: { value: 'delete', danger: true }, text: 'Delete' },
      ] },
    ],
    root: ROOT([slot('default')]),
    list: [
      { name: 'Target', description: 'The area that opens the menu: right-click, long-press, Shift+F10 or the menu key. Its children are the area.', template: TARGET([slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Content', description: 'The menu, drawn at the pointer while open. Holds items and separators; arrows move between them.', template: CONTENT([slot('default')]), slots: [{ name: 'default' }] },
      {
        name: 'Item',
        description: 'One choice. `value` is what `select` reports; `disabled` skips it, `danger` colours it.',
        props: [{ name: 'value', type: 'string' }, { name: 'disabled', type: 'boolean', optional: true }, { name: 'danger', type: 'boolean', optional: true }],
        template: el('button', { type: 'button', role: 'menuitem', tabindex: '-1', 'data-slot': 'context-menu-item', ':data-value': 'props.value', ':data-highlighted': "state.highlight === props.value ? '' : undefined", ':data-danger': "props.danger ? '' : undefined", ':disabled': 'props.disabled', '@click': 'controller.select(props.value)', '@pointerenter': 'controller.hover(props.value)' }, [slot('default')]),
        slots: [{ name: 'default' }],
      },
      { name: 'Separator', description: 'A line between groups of items.', template: SEPARATOR },
      { name: 'Shortcut', description: 'A key hint at the end of an item: ⌘C.', template: el('kbd', { 'data-slot': 'context-menu-shortcut' }, [slot('default')]), slots: [{ name: 'default' }] },
    ],
  },
  demo: { imports: ['menuItems'], props: { items: 'menuItems' }, content: '<div class="context-demo"><span class="context-demo-file">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div>', events: { select: '`Chose ${e.item.label}`' } },
})
