import { defineComponent, el, text, each, when, slot, prim } from '../spec.mjs'
import { app } from '../_app-page.mjs'

// The pieces, shared by the ready-made template (items from `groups`) and the parts
// (SidebarRoot, SidebarNav, SidebarGroup, SidebarItem, SidebarSub…) for writing them out.
const TIP = el('span', { 'data-slot': 'sidebar-tip', 'aria-hidden': 'true' })
const ROOT = (children) => el('aside', {
  'data-slot': 'sidebar', ref: 'root',
  ':data-variant': 'state.variant', ':data-side': 'state.side', ':data-submenu': 'state.submenu',
  ':data-collapsed': "state.collapsed ? '' : undefined", ':data-hidden': 'state.hidden', ':data-narrow': 'state.narrow', ':data-drawer': 'state.drawer',
}, [...children, TIP])
const TOGGLE = el('button', { type: 'button', 'data-slot': 'sidebar-toggle', ':aria-label': 'state.toggleLabel', ':data-tip': 'state.toggleLabel', ':aria-expanded': "state.expanded ? 'true' : 'false'", '@click': 'controller.toggle()' })
const NAV = (children) => el('nav', { 'data-slot': 'sidebar-nav', 'aria-label': 'Main' }, [el('span', { 'data-slot': 'sidebar-pill', 'aria-hidden': 'true' }), ...children])
const SEARCH = (hint) => el('label', { 'data-slot': 'sidebar-search', ':data-tip': hint }, [el('input', { type: 'text', autocomplete: 'off', ':placeholder': hint, ':aria-label': hint })])
const EMPTY = (children) => el('p', { 'data-slot': 'sidebar-empty', role: 'status' }, children)
const EDGE = el('div', { 'data-slot': 'sidebar-rail', role: 'separator', tabindex: '0', 'aria-orientation': 'vertical', 'aria-label': 'Sidebar width', ':aria-valuenow': 'state.width', ':aria-valuemin': 'state.minWidth', ':aria-valuemax': 'state.maxWidth' })

// A line icon from its path, a picture from its address, else the text itself (an emoji, letters).
const drawn = (icon) => when(`controller.icon(${icon}).path`,
  el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('path', { ':d': `controller.icon(${icon}).path` })]),
  when(`controller.icon(${icon}).src`, el('img', { ':src': `controller.icon(${icon}).src`, alt: '' }), text(`controller.icon(${icon}).text`)))
const ICON = (tint, status, children) => el('span', { 'data-slot': 'sidebar-icon', 'aria-hidden': 'true', ':data-tint': `${tint} ? '' : undefined`, '--sidebar-tint': `${tint} || 'transparent'` }, [
  ...children,
  ...(status ? [when(status, el('i', { 'data-slot': 'sidebar-status', ':data-status': status }))] : []),
])
const CARET = el('span', { 'data-slot': 'sidebar-caret', 'aria-hidden': 'true' })
const BADGE = (e) => when(e, el('span', { 'data-slot': 'sidebar-badge' }, [text(e)]))
const HINT = (e) => when(e, el('span', { 'data-slot': 'sidebar-hint' }, [text(e)]))
const TEXT = (children) => el('span', { 'data-slot': 'sidebar-text' }, children)
// A page with an address is a link, so it opens in a new tab like any other.
const linked = (href, props, children) => when(href, el('a', { ':href': href, ...props }, children), el('button', { type: 'button', ...props }, children))
const GROUP = ({ label, collapsible, closed, fold }, children) => el('div', { 'data-slot': 'sidebar-group', ':data-closed': `${closed} ? '' : undefined` }, [
  when(collapsible,
    el('button', { type: 'button', 'data-slot': 'sidebar-label', ':aria-expanded': `${closed} ? 'false' : 'true'`, '@click': fold }, [text(label), CARET]),
    when(label, el('p', { 'data-slot': 'sidebar-label' }, [text(label)]))),
  el('div', { 'data-slot': 'sidebar-list', ':inert': closed }, [el('ul', {}, children)]),
])
const SUB = (label, open, back, children) => el('div', { 'data-slot': 'sidebar-sub', ':inert': `!(${open})` }, [
  el('button', { type: 'button', 'data-slot': 'sidebar-back', '@click': back }, [text(label)]),
  el('ul', {}, children),
])

// The workspace picker and the account button: a row with a picture, and UI SDK's Menu.
const FACE = (icon, tint) => el('span', { 'data-slot': 'sidebar-face', 'aria-hidden': 'true', ...(tint ? { ':data-tint': `${tint} ? '' : undefined`, '--sidebar-tint': `${tint} || 'transparent'` } : {}) }, [drawn(icon)])
const WHO = (title, detail) => el('span', { 'data-slot': 'sidebar-who' }, [el('b', {}, [text(title)]), when(detail, el('small', {}, [text(detail)]))])
const SWITCHER = prim('Menu', { '@action': 'controller.move($value)' }, [
  prim('MenuTrigger', { 'data-part': 'sidebar-switch', ':data-tip': 'state.place' }, [FACE('state.placeIcon', 'state.placeTint'), WHO('state.place', 'state.placeDetail'), el('span', { 'data-slot': 'sidebar-updown', 'aria-hidden': 'true' })]),
  prim('MenuContent', { 'data-part': 'sidebar-menu', 'aria-label': 'Workspaces', side: 'bottom', align: 'start' }, [
    each('w', 'state.workspaces', 'w.id', prim('MenuItem', { ':value': 'w.id', 'data-part': 'sidebar-choice', ':data-current': "w.id === state.workspace ? '' : undefined", ':aria-current': "w.id === state.workspace ? 'true' : undefined" }, [FACE('w.icon ?? w.label.slice(0, 1)', "(w.tint ?? '')"), WHO('w.label', "(w.detail ?? '')")])),
  ]),
])
const ACCOUNT = prim('Menu', { '@action': "controller.act($value, 'account')" }, [
  prim('MenuTrigger', { 'data-part': 'sidebar-switch', ':data-tip': 'state.userName' }, [el('span', { 'data-slot': 'sidebar-face', 'data-round': '', 'aria-hidden': 'true' }, [when('state.userImage', el('img', { ':src': 'state.userImage', alt: '' }), text('state.userName.slice(0, 1)'))]), WHO('state.userName', 'state.userDetail'), el('span', { 'data-slot': 'sidebar-updown', 'aria-hidden': 'true' })]),
  prim('MenuContent', { 'data-part': 'sidebar-menu', 'aria-label': 'Account', side: 'top', align: 'start' }, [
    each('m', 'state.userMenu', 'm.id', prim('MenuItem', { ':value': 'm.id', 'data-part': 'sidebar-choice' }, [when('m.icon', FACE("(m.icon ?? '')", "(m.tint ?? '')")), WHO('m.label', "(m.detail ?? '')")])),
  ]),
])

const LINK = {
  'data-slot': 'sidebar-link', ':aria-current': "row.active && !row.hasChildren ? 'page' : undefined", ':aria-expanded': "row.hasChildren ? (row.open ? 'true' : 'false') : undefined",
  ':data-active': "row.active ? '' : undefined", '@click': 'controller.select(row.id)',
}
const ROW = [ICON('row.tint', 'row.status', [drawn('row.icon')]), TEXT([text('row.label')]), HINT('row.hint'), BADGE('row.badge'), when('row.hasChildren', CARET)]
const CHILD = { 'data-slot': 'sidebar-sublink', ':aria-current': "child.active ? 'page' : undefined", '@click': 'controller.select(child.id)' }

export default defineComponent({
  name: 'Sidebar',
  slug: 'sidebar',
  description: 'App navigation: groups, sub-menus that unfold or slide in, a pill that glides to the current page. Collapses to icons or hides and peeks back, resizes by its edge, filters as you type.',
  controller: { create: 'createSidebar', from: '@uispace/core/sidebar', types: ['SidebarGroup', 'SidebarChoice', 'SidebarUser', 'SidebarVariant', 'SidebarChange'] },
  props: [
    { name: 'groups', type: 'SidebarGroup[]', sync: 'setGroups', optional: true },
    // The current page's id.
    { name: 'value', type: 'string', sync: 'setValue', optional: true },
    { name: 'variant', type: 'SidebarVariant', sync: 'setVariant', optional: true },
    { name: 'side', type: "'left' | 'right'", sync: 'setSide', optional: true },
    { name: 'collapsed', type: 'boolean', sync: 'setCollapsed', optional: true },
    // What collapsing does.
    { name: 'collapse', type: "'icons' | 'hidden' | 'none'", sync: 'setCollapse', optional: true },
    // How an item's children show.
    { name: 'submenu', type: "'unfold' | 'drill'", sync: 'setSubmenu', optional: true },
    { name: 'resizable', type: 'boolean', sync: 'setResizable', optional: true },
    { name: 'width', type: 'number', sync: 'setWidth', optional: true },
    { name: 'minWidth', type: 'number', sync: 'setMinWidth', optional: true },
    { name: 'maxWidth', type: 'number', sync: 'setMaxWidth', optional: true },
    { name: 'shortcut', type: 'string', sync: 'setShortcut', optional: true },
    { name: 'brand', type: 'string', sync: 'setBrand', optional: true },
    { name: 'logo', type: 'string', sync: 'setLogo', optional: true },
    // The search field's placeholder; without it there is no field.
    { name: 'search', type: 'string', sync: 'setSearch', optional: true },
    { name: 'workspaces', type: 'SidebarChoice[]', sync: 'setWorkspaces', optional: true },
    { name: 'workspace', type: 'string', sync: 'setWorkspace', optional: true },
    { name: 'user', type: 'SidebarUser', sync: 'setUser', optional: true },
    // Below this container width (in pixels) it is a bar with a menu button, or a drawer.
    { name: 'collapseBelow', type: 'number', sync: 'setCollapseBelow', optional: true },
    { name: 'phone', type: "'bar' | 'drawer'", sync: 'setPhone', optional: true },
  ],
  events: [
    { name: 'valueChange', type: 'SidebarChange', option: 'onValueChange' },
    { name: 'collapsedChange', type: '{ collapsed: boolean }', option: 'onCollapsedChange' },
    { name: 'widthChange', type: '{ width: number }', option: 'onWidthChange' },
    { name: 'workspaceChange', type: '{ value: string }', option: 'onWorkspaceChange' },
    { name: 'action', type: "{ value: string; from: 'item' | 'account' }", option: 'onAction' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      select: 'Go to a page: pass the item id.',
      expand: 'Open or close a sub-menu: pass its id.',
      toggle: 'Collapse the sidebar, or bring it back.',
      filter: 'Show only the items whose name holds these words; pass an empty string for all.',
      move: 'Switch to another workspace: pass its id.',
    },
  },
  mount: 'root',
  template: ROOT([
    el('div', { 'data-slot': 'sidebar-head' }, [
      when('state.workspaces.length', SWITCHER, when('state.brand', el('span', { 'data-slot': 'sidebar-brand' }, [FACE('(state.logo || state.brand.slice(0, 1))'), el('b', {}, [text('state.brand')])]))),
      when('state.canToggle', TOGGLE),
    ]),
    when('state.search', SEARCH('state.search')),
    NAV([
      each('group', 'state.groups', 'group.id', GROUP({ label: 'group.label', collapsible: 'group.collapsible', closed: 'group.closed', fold: 'controller.fold(group.id, group.closed)' }, [
        each('row', 'group.rows', 'row.id', el('li', { 'data-slot': 'sidebar-item', ':data-value': 'row.id', ':data-open': "row.open ? '' : undefined" }, [
          linked('row.href', LINK, ROW),
          when('row.action', el('button', { type: 'button', 'data-slot': 'sidebar-action', ':aria-label': "row.action + ': ' + row.label", '@click': 'controller.act(row.id)' })),
          when('row.hasChildren', SUB('row.label', 'row.open', 'controller.expand(row.id)', [
            each('child', 'row.children', 'child.id', el('li', {}, [linked('child.href', CHILD, [TEXT([text('child.label')]), BADGE('child.badge')])])),
          ])),
        ])),
      ])),
      EMPTY(['Nothing found']),
    ]),
    when('state.userName', el('div', { 'data-slot': 'sidebar-foot' }, [ACCOUNT])),
    when('state.resizable', EDGE),
  ]),
  parts: {
    description: 'The sidebar as parts: holds the current page, the open sub-menus, the collapse, the width and the filter, and reports what changes. Write the groups and items out inside a Nav.',
    example: [
      { part: 'Header', children: ['Switcher', 'Trigger'] },
      { part: 'Search', attrs: { placeholder: 'Search' } },
      { part: 'Nav', children: [
        { part: 'Group', attrs: { label: 'Workspace' }, children: [
          { part: 'Item', attrs: { value: 'inbox', icon: '✉', badge: '4' }, text: 'Inbox' },
          { part: 'Sub', attrs: { value: 'projects', label: 'Projects', icon: '▦' }, children: [
            { part: 'SubItem', attrs: { value: 'roadmap' }, text: 'Roadmap' },
            { part: 'SubItem', attrs: { value: 'launch' }, text: 'Launch' },
          ] },
        ] },
      ] },
      { part: 'Footer', children: ['Account'] },
    ],
    root: ROOT([slot('default')]),
    list: [
      { name: 'Header', description: 'The top row: your brand or the Switcher, and usually the Trigger.', template: el('div', { 'data-slot': 'sidebar-head' }, [slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Trigger', description: 'Collapses the sidebar, and brings it back.', template: TOGGLE },
      { name: 'Switcher', description: 'The workspace picker: the current one of the root’s `workspaces`, and a menu of them all.', template: el('div', { 'data-slot': 'sidebar-picker' }, [SWITCHER]) },
      { name: 'Search', description: 'A field that filters the items as you type; Enter opens the first.', props: [{ name: 'placeholder', type: 'string', optional: true }], template: SEARCH("(props.placeholder ?? 'Search')") },
      { name: 'Nav', description: 'The navigation; the pill glides to the current page inside it.', template: NAV([slot('default')]), slots: [{ name: 'default' }] },
      {
        name: 'Group', description: 'A labelled group of items. `collapsible` lets people fold it away by its label; `closed` starts it folded.',
        props: [{ name: 'label', type: 'string', optional: true }, { name: 'collapsible', type: 'boolean', optional: true }, { name: 'closed', type: 'boolean', optional: true }],
        template: GROUP({ label: "(props.label ?? '')", collapsible: 'props.collapsible', closed: "(!state.query && (state.closed[props.label ?? ''] ?? !!props.closed))", fold: "controller.fold(props.label ?? '', state.closed[props.label ?? ''] ?? !!props.closed)" }, [slot('default')]),
        slots: [{ name: 'default' }],
      },
      {
        name: 'Item', description: 'A page: `value` names it, `href` makes it a link, `icon` shows when collapsed (or fill `mark` with an icon component), `badge` and `hint` sit at the end. Its children are the label.',
        props: ['value', 'icon', 'badge', 'hint', 'href', 'tint', 'status', 'action'].map((name, i) => ({ name, type: 'string', ...(i ? { optional: true } : {}) })),
        template: el('li', { 'data-slot': 'sidebar-item', ':data-value': 'props.value' }, [
          ...[linked('props.href', { 'data-slot': 'sidebar-link', ':aria-current': "state.value === props.value ? 'page' : undefined", ':data-active': "state.value === props.value ? '' : undefined", '@click': 'controller.select(props.value)' }, [
            ICON("(props.tint ?? '')", "(props.status ?? '')", [slot('mark', null, [drawn("(props.icon ?? '')")])]),
            TEXT([slot('default')]),
            HINT("(props.hint ?? '')"),
            BADGE("(props.badge ?? '')"),
          ])],
          when('props.action', el('button', { type: 'button', 'data-slot': 'sidebar-action', ':aria-label': 'props.action', '@click': 'controller.act(props.value)' })),
        ]),
        slots: [{ name: 'default' }, { name: 'mark' }],
      },
      {
        name: 'Sub', description: 'An item with pages under it, which unfold or slide in: `value` names it, `label` and `icon` show on its row.',
        props: [{ name: 'value', type: 'string' }, { name: 'label', type: 'string' }, { name: 'icon', type: 'string', optional: true }, { name: 'tint', type: 'string', optional: true }],
        template: el('li', { 'data-slot': 'sidebar-item', ':data-value': 'props.value', ':data-open': "state.openIds.includes(props.value) ? '' : undefined" }, [
          el('button', { type: 'button', 'data-slot': 'sidebar-link', ':aria-expanded': "state.openIds.includes(props.value) ? 'true' : 'false'", '@click': 'controller.expand(props.value)' }, [
            ICON("(props.tint ?? '')", '', [drawn("(props.icon ?? '')")]),
            TEXT([text('props.label')]),
            CARET,
          ]),
          SUB('props.label', 'state.openIds.includes(props.value)', 'controller.expand(props.value)', [slot('default')]),
        ]),
        slots: [{ name: 'default' }],
      },
      {
        name: 'SubItem', description: 'A page inside a Sub. Its children are the label.', props: [{ name: 'value', type: 'string' }, { name: 'href', type: 'string', optional: true }],
        template: el('li', {}, [linked('props.href', { 'data-slot': 'sidebar-sublink', ':aria-current': "state.value === props.value ? 'page' : undefined", '@click': 'controller.select(props.value)' }, [TEXT([slot('default')])])]),
        slots: [{ name: 'default' }],
      },
      { name: 'Empty', description: 'Shown when the search finds nothing. Goes in the Nav.', template: EMPTY([slot('default', null, ['Nothing found'])]), slots: [{ name: 'default' }] },
      { name: 'Footer', description: 'The bottom of the sidebar, which stays put while the items scroll.', template: el('div', { 'data-slot': 'sidebar-foot' }, [slot('default')]), slots: [{ name: 'default' }] },
      { name: 'Account', description: 'Who is signed in: the root’s `user`, with a menu.', template: el('div', { 'data-slot': 'sidebar-picker' }, [ACCOUNT]) },
      { name: 'Rail', description: 'The edge: drag it (or use the arrow keys) to resize, past the smallest width to collapse, double-click for the first width.', template: EDGE },
    ],
  },
  demo: {
    imports: ['appGroups', 'appSpaces', 'appUser'], state: { page: "'Inbox'" },
    scene: app('board', { open: false }),
    props: { groups: 'appGroups', value: 'page', workspaces: 'appSpaces', user: 'appUser', search: "'Search'", resizable: 'true', collapseBelow: '480' },
    events: { valueChange: '`Opened ${e.value}`', workspaceChange: '`Moved to ${e.value}`', action: '`Chose ${e.value}`' }, sets: { valueChange: ['page', 'e.value'] },
  },
})
