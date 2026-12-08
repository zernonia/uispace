import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Sidebar',
  slug: 'sidebar',
  description: 'App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.',
  controller: { create: 'createSidebar', from: '@uiverse/core/sidebar', types: ['SidebarGroup'] },
  props: [
    { name: 'groups', type: 'SidebarGroup[]', sync: 'setGroups' },
    // The current page's id.
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    // Icons only.
    { name: 'collapsed', type: 'boolean', sync: 'setCollapsed', optional: true },
  ],
  events: [
    { name: 'valueChange', type: '{ value: string }', option: 'onValueChange' },
    { name: 'collapsedChange', type: '{ collapsed: boolean }', option: 'onCollapsedChange' },
  ],
  slots: [],
  mount: 'root',
  template: el('aside', { 'data-slot': 'sidebar', ref: 'root', ':data-collapsed': "state.collapsed ? '' : undefined" }, [
    el('div', { 'data-slot': 'sidebar-head' }, [
      el('span', { 'data-slot': 'sidebar-brand' }, [el('i', { 'aria-hidden': 'true' }), el('b', {}, ['Northwind'])]),
      el('button', { type: 'button', 'data-slot': 'sidebar-toggle', ':aria-label': 'state.toggleLabel', ':aria-expanded': "state.collapsed ? 'false' : 'true'", '@click': 'controller.toggle()' }),
    ]),
    el('nav', { 'data-slot': 'sidebar-nav', 'aria-label': 'Main' }, [
      el('span', { 'data-slot': 'sidebar-pill', 'aria-hidden': 'true' }),
      each('group', 'state.groups', 'group.id', el('div', { 'data-slot': 'sidebar-group' }, [
        el('p', { 'data-slot': 'sidebar-label' }, [text('group.label')]),
        el('ul', {}, [
          each('row', 'group.rows', 'row.id', el('li', { 'data-slot': 'sidebar-item', ':data-open': "row.open ? '' : undefined" }, [
            el('button', { type: 'button', 'data-slot': 'sidebar-link', ':title': 'row.label', ':aria-current': "row.active && !row.hasChildren ? 'page' : undefined", ':aria-expanded': "row.hasChildren ? (row.open ? 'true' : 'false') : undefined", ':data-active': "row.active ? '' : undefined", '@click': 'controller.select(row.id)' }, [
              el('span', { 'data-slot': 'sidebar-icon', 'aria-hidden': 'true' }, [text('row.icon')]),
              el('span', { 'data-slot': 'sidebar-text' }, [text('row.label')]),
              when('row.badge', el('span', { 'data-slot': 'sidebar-badge' }, [text('row.badge')])),
              when('row.hasChildren', el('span', { 'data-slot': 'sidebar-caret', 'aria-hidden': 'true' })),
            ]),
            when('row.hasChildren', el('div', { 'data-slot': 'sidebar-sub' }, [
              el('ul', {}, [
                each('child', 'row.children', 'child.id', el('li', {}, [
                  el('button', { type: 'button', 'data-slot': 'sidebar-sublink', ':aria-current': "child.active ? 'page' : undefined", ':tabindex': 'row.open ? 0 : -1', '@click': 'controller.select(child.id)' }, [text('child.label')]),
                ])),
              ]),
            ])),
          ])),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['sidebarGroups'], props: { groups: 'sidebarGroups', value: "'inbox'" }, events: { valueChange: '`Opened ${e.value}`' } },
})
