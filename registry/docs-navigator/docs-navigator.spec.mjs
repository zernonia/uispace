import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Sidebar from '../sidebar/sidebar.spec.mjs'
import Breadcrumb from '../breadcrumb/breadcrumb.spec.mjs'
import RelativeTime from '../relative-time/relative-time.spec.mjs'

export default defineComponent({
  name: 'DocsNavigator',
  slug: 'docs-navigator',
  block: 'Docs',
  description: 'Docs: the sidebar picks a page; the breadcrumb, title, text and last updated follow.',
  controller: { create: 'createDocsNavigator', from: '@uispace/core/blocks/docs-navigator', types: ['DocPage', 'SidebarGroup'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'groups', type: 'SidebarGroup[]', sync: 'setGroups' },
    { name: 'pages', type: 'DocPage[]', sync: 'setPages' },
    { name: 'page', type: 'string', sync: 'setPage', optional: true },
  ],
  events: [
    { name: 'navigate', type: '{ id: string }', option: 'onNavigate' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      go: 'Open a docs page: pass its id.',
    },
  },
  mount: 'root',
  template: section('docs-navigator', [
    head(),
    el('div', { 'data-slot': 'docs-navigator-grid' }, [
      use(Sidebar, { collapse: 'none', ':groups': 'state.groups', ':value': 'state.value', '@valueChange': 'controller.go($event.value)' }),
      el('article', { 'data-slot': 'docs-navigator-page', 'aria-live': 'polite' }, [
        use(Breadcrumb, { ':items': 'state.crumbs' }),
        el('h3', {}, [text('state.title')]),
        each('t', 'state.text', 't.id', el('p', {}, [text('t.t')])),
        el('small', {}, ['Updated ', use(RelativeTime, { ':date': 'state.updated' })]),
      ]),
    ]),
  ]),
  demo: { imports: ['docGroups', 'docPages'], props: { heading: "'Documentation'", subheading: "''", groups: 'docGroups', pages: 'docPages' }, events: { navigate: '`Page ${e.id}`' } },
})
