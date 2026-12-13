import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'ContextMenu',
  slug: 'context-menu',
  description: 'Right-click, long-press or Shift+F10 on an area for a menu at the pointer; arrows, Enter and Escape work.',
  controller: { create: 'createContextMenu', from: '@uispace/core/context-menu', types: ['MenuEntry'] },
  props: [{ name: 'items', type: 'MenuEntry[]', sync: 'setItems' }],
  events: [{ name: 'select', type: '{ item: MenuEntry }', option: 'onSelect' }],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'context-menu', ref: 'root' }, [
    el('div', { 'data-slot': 'context-menu-target', tabindex: '0', 'aria-haspopup': 'menu' }, [slot('default', null)]),
    when('state.open',
      el('div', { role: 'menu', tabindex: '-1', 'data-slot': 'context-menu-content', '--menu-x': "state.x + 'px'", '--menu-y': "state.y + 'px'" }, [
        each('row', 'state.rows', 'row.id',
          el('div', { role: 'none', 'data-slot': 'context-menu-row' }, [
            when('row.separator',
              el('div', { role: 'separator', 'data-slot': 'context-menu-separator' }),
              el('button', { type: 'button', role: 'menuitem', tabindex: '-1', 'data-slot': 'context-menu-item', ':data-highlighted': "row.highlighted ? '' : undefined", ':data-danger': "row.danger ? '' : undefined", ':disabled': 'row.disabled', '@click': 'controller.select(row.id)', '@pointerenter': 'controller.hover(row.id)' }, [
                el('span', {}, [text("row.label ?? ''")]),
                when('row.shortcut', el('kbd', { 'data-slot': 'context-menu-shortcut' }, [text("row.shortcut ?? ''")])),
              ])),
          ])),
      ])),
  ]),
  demo: { imports: ['menuItems'], props: { items: 'menuItems' }, content: '<div class="context-demo"><span class="context-demo-file">PDF</span><b>Q3 roadmap.pdf</b><small>2.4 MB · right-click for actions</small></div>', events: { select: '`Chose ${e.item.label}`' } },
})
