import { defineComponent, el, text, each, when, prim } from '../spec.mjs'

export default defineComponent({
  name: 'ResourceLibrary',
  slug: 'resource-library',
  block: 'Resources',
  description: 'Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards go and the new ones rise in.',
  controller: { create: 'createResourceLibrary', from: '@uispace/core/blocks/resource-library', types: ['Resource'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'resources', type: 'Resource[]', sync: 'setResources' },
  ],
  events: [{ name: 'open', type: '{ id: string }', option: 'onOpen' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      tab: 'Switch the kind of resource: pass the tab id.',
      open: 'Open a resource: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'resource-library', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    // The kinds are UI SDK's tabs: one tab stop, and the arrow keys move between them.
    prim('Tabs', { 'data-part': 'resource-library-root', ':value': 'state.tabPick', '@valueChange': 'controller.tab($value)' }, [
      prim('TabsList', { 'data-part': 'resource-library-tabs', 'aria-label': 'Kind', '--n': 'state.count' }, [
        each('t', 'state.tabs', 't.id', prim('TabsTab', { ':value': 't.id' }, [text('t.label')])),
        prim('TabsIndicator'),
      ]),
      prim('TabsPanel', { 'data-part': 'resource-library-panel', ':value': 'state.tabPick' }, [el('ul', { 'data-slot': 'resource-library-grid' }, [
        each('r', 'state.cards', 'r.key', el('li', { 'data-slot': 'resource-library-card', '--hue': 'r.hue', '--i': 'r.i', ':data-kind': 'r.kindId' }, [
          el('div', { 'data-slot': 'resource-library-art', 'aria-hidden': 'true' }, [when('r.image', el('img', { 'data-slot': 'resource-library-image', ':src': 'r.image', alt: '', draggable: 'false', decoding: 'async' })), el('i')]),
          el('small', {}, [text('r.kind'), ' · ', text('r.meta')]),
          el('h3', {}, [el('button', { type: 'button', '@click': 'controller.open(r.id)' }, [text('r.title')])]),
          el('p', {}, [text('r.text')]),
        ])),
      ])]),
    ]),
  ]),
  demo: { imports: ['resources'], props: { heading: "'Learn motion, one piece at a time'", subheading: "'Guides, recorded workshops and starter templates from the team.'", resources: 'resources' }, events: { open: '`Opened ${e.id}`' } },
})
