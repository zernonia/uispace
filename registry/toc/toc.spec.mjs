import { defineComponent, el, text, each, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Toc',
  slug: 'toc',
  description: 'A table of contents that follows your scroll: the current section lights up and a pill slides behind it.',
  controller: { create: 'createToc', from: '@uispace/core/toc', types: ['TocEntry'] },
  props: [{ name: 'items', type: 'TocEntry[]', sync: 'setItems' }],
  events: [{ name: 'navigate', type: '{ id: string }', option: 'onNavigate' }],
  slots: [{ name: 'default' }],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      go: 'Scroll to a section: pass its id.',
    },
  },
  mount: 'root',
  template: el('div', { 'data-slot': 'toc', ref: 'root' }, [
    el('div', { 'data-slot': 'toc-content', tabindex: '0' }, [slot('default', null)]),
    el('nav', { 'aria-label': 'On this page', 'data-slot': 'toc-nav' }, [
      el('p', { 'data-slot': 'toc-heading' }, ['On this page']),
      el('div', { 'data-slot': 'toc-rail' }, [
        el('span', { 'data-slot': 'toc-marker', 'aria-hidden': 'true' }),
        each('row', 'state.rows', 'row.id',
          el('button', { type: 'button', 'data-slot': 'toc-link', ':data-id': 'row.id', '--depth': 'row.depth', ':aria-current': "row.active ? 'location' : undefined", '@click': 'controller.go(row.id)' }, [text('row.label')])),
      ]),
    ]),
  ]),
  demo: {
    imports: ['tocItems'],
    props: { items: 'tocItems' },
    content: '<article class="toc-demo"><h3 id="toc-intro">Introduction</h3><p>uispace is a motion-first component library for six frameworks.</p><p>Each component is one spec and a core controller.</p><h3 id="toc-install">Installation</h3><p>Add the core and the theme, then copy a component.</p><p>Pro scenes need the Pro package.</p><h4 id="toc-usage">Usage</h4><p>Import it and pass props, like any component.</p><p>Events arrive the framework’s way.</p><h4 id="toc-theming">Theming</h4><p>Every part has a data-slot; every motion a CSS variable.</p><p>Your styles always win.</p><h3 id="toc-faq">FAQ</h3><p>Yes, it works with server rendering.</p><p>Yes, it is accessible.</p><p>Yes, really six frameworks.</p></article>',
  },
})
