import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

// The pieces, shared by the ready-made template (items from `groups`) and the parts
// (SidebarRoot, SidebarNav, SidebarGroup, SidebarItem, SidebarSub…) for writing them out.
const ROOT = (children) => el('aside', { 'data-slot': 'sidebar', ref: 'root', ':data-collapsed': "state.collapsed ? '' : undefined", ':data-narrow': 'state.narrow' }, children)
const TOGGLE = el('button', { type: 'button', 'data-slot': 'sidebar-toggle', ':aria-label': 'state.toggleLabel', ':aria-expanded': "state.expanded ? 'true' : 'false'", '@click': 'controller.toggle()' })
const NAV = (children) => el('nav', { 'data-slot': 'sidebar-nav', 'aria-label': 'Main' }, [el('span', { 'data-slot': 'sidebar-pill', 'aria-hidden': 'true' }), ...children])

export default defineComponent({
  name: 'Sidebar',
  slug: 'sidebar',
  description: 'App navigation in labelled groups, with nested items that unfold, an active pill that glides to the current page, and a collapse to icons.',
  controller: { create: 'createSidebar', from: '@uispace/core/sidebar', types: ['SidebarGroup'] },
  props: [
    { name: 'groups', type: 'SidebarGroup[]', sync: 'setGroups', optional: true },
    // The current page's id.
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    // Icons only.
    { name: 'collapsed', type: 'boolean', sync: 'setCollapsed', optional: true },
    // Below this container width (in pixels) it is a bar with a menu button.
    { name: 'collapseBelow', type: 'number', sync: 'setCollapseBelow', optional: true },
  ],
  events: [
    { name: 'valueChange', type: '{ value: string }', option: 'onValueChange' },
    { name: 'collapsedChange', type: '{ collapsed: boolean }', option: 'onCollapsedChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Go to a page: pass the item id.',
      expand: 'Open or close a sub-menu: pass its id.',
      toggle: 'Collapse the sidebar to icons, or expand it.',
    },
  },
  mount: 'root',
  template: ROOT([
    el('div', { 'data-slot': 'sidebar-head' }, [
      el('span', { 'data-slot': 'sidebar-brand' }, [el('i', { 'aria-hidden': 'true' }), el('b', {}, ['Northwind'])]),
      TOGGLE,
    ]),
    NAV([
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
  parts: {
    description: 'The sidebar as parts: holds the current page, the open sub-menus and the collapse, and reports `valueChange` and `collapsedChange`. Write the groups and items out inside a Nav.',
    example: [
      { part: 'Header', children: [{ tag: 'b', children: ['Acme'] }, 'Trigger'] },
      { part: 'Nav', children: [
        { part: 'Group', attrs: { label: 'Workspace' }, children: [
          { part: 'Item', attrs: { value: 'inbox', icon: '✉', badge: '4' }, text: 'Inbox' },
          { part: 'Sub', attrs: { value: 'projects', label: 'Projects', icon: '▦' }, children: [
            { part: 'SubItem', attrs: { value: 'roadmap' }, text: 'Roadmap' },
            { part: 'SubItem', attrs: { value: 'launch' }, text: 'Launch' },
          ] },
        ] },
      ] },
    ],
    root: ROOT([slot('default')]),
    list: [
      { name: 'Header', description: 'The top row: your brand, and usually the Trigger.', template: el('div', { 'data-slot': 'sidebar-head' }, [slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Trigger', description: 'Collapses the sidebar to icons, and back.', template: TOGGLE },
      { name: 'Nav', description: 'The navigation; the pill glides to the current page inside it.', template: NAV([slot('default')]), slots: [{ name: 'default' }] },
      {
        name: 'Group', description: 'A labelled group of items.', props: [{ name: 'label', type: 'string' }],
        template: el('div', { 'data-slot': 'sidebar-group' }, [el('p', { 'data-slot': 'sidebar-label' }, [text('props.label')]), el('ul', {}, [slot('default')])]),
        slots: [{ name: 'default' }],
      },
      {
        name: 'Item', description: 'A page: `value` names it, `icon` shows when collapsed, `badge` counts. Its children are the label.',
        props: [{ name: 'value', type: 'string' }, { name: 'icon', type: 'string', optional: true }, { name: 'badge', type: 'string', optional: true }],
        template: el('li', { 'data-slot': 'sidebar-item' }, [
          el('button', { type: 'button', 'data-slot': 'sidebar-link', ':aria-current': "state.value === props.value ? 'page' : undefined", ':data-active': "state.value === props.value ? '' : undefined", '@click': 'controller.select(props.value)' }, [
            el('span', { 'data-slot': 'sidebar-icon', 'aria-hidden': 'true' }, [text("props.icon ?? ''")]),
            el('span', { 'data-slot': 'sidebar-text' }, [slot('default')]),
            when('props.badge', el('span', { 'data-slot': 'sidebar-badge' }, [text("props.badge ?? ''")])),
          ]),
        ]),
        slots: [{ name: 'default' }],
      },
      {
        name: 'Sub', description: 'An item that unfolds to SubItems: `value` names it, `label` and `icon` show on its row.',
        props: [{ name: 'value', type: 'string' }, { name: 'label', type: 'string' }, { name: 'icon', type: 'string', optional: true }],
        template: el('li', { 'data-slot': 'sidebar-item', ':data-open': "state.openIds.includes(props.value) ? '' : undefined" }, [
          el('button', { type: 'button', 'data-slot': 'sidebar-link', ':title': 'props.label', ':aria-expanded': "state.openIds.includes(props.value) ? 'true' : 'false'", '@click': 'controller.expand(props.value)' }, [
            el('span', { 'data-slot': 'sidebar-icon', 'aria-hidden': 'true' }, [text("props.icon ?? ''")]),
            el('span', { 'data-slot': 'sidebar-text' }, [text('props.label')]),
            el('span', { 'data-slot': 'sidebar-caret', 'aria-hidden': 'true' }),
          ]),
          el('div', { 'data-slot': 'sidebar-sub', ':inert': '!state.openIds.includes(props.value)' }, [el('ul', {}, [slot('default')])]),
        ]),
        slots: [{ name: 'default' }],
      },
      {
        name: 'SubItem', description: 'A page inside a Sub. Its children are the label.', props: [{ name: 'value', type: 'string' }],
        template: el('li', {}, [el('button', { type: 'button', 'data-slot': 'sidebar-sublink', ':aria-current': "state.value === props.value ? 'page' : undefined", '@click': 'controller.select(props.value)' }, [slot('default')])]),
        slots: [{ name: 'default' }],
      },
    ],
  },
  demo: { imports: ['sidebarGroups'], state: { page: "'inbox'" }, props: { groups: 'sidebarGroups', value: 'page' }, events: { valueChange: '`Opened ${e.value}`' }, sets: { valueChange: ['page', 'e.value'] } },
})
