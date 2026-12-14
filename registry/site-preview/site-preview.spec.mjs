import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import BrowserTabs from '../browser-tabs/browser-tabs.spec.mjs'

export default defineComponent({
  name: 'SitePreview',
  slug: 'site-preview',
  block: 'Developer',
  description: 'A site preview: browser tabs over a page; picking a tab shows that page.',
  controller: { create: 'createSitePreview', from: '@uispace/core/blocks/site-preview', types: ['PreviewPage'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'pages', type: 'PreviewPage[]', sync: 'setPages' },
  ],
  events: [
    { name: 'open', type: '{ id: string }', option: 'onOpen' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Show a page: pass the tab id.',
    },
  },
  mount: 'root',
  template: section('site-preview', [
    head(),
    el('div', { 'data-slot': 'site-preview-window' }, [
      use(BrowserTabs, { ':tabs': 'state.tabs', '@select': 'controller.open($event.id)' }),
      el('div', { 'data-slot': 'site-preview-page', '--hue': 'state.hue', 'aria-live': 'polite' }, [
        when('state.image', el('img', { ':src': 'state.image', alt: '', decoding: 'async' })),
        el('div', {}, [el('h3', {}, [text('state.title')]), el('p', {}, [text('state.text')])]),
      ]),
    ]),
  ]),
  demo: { imports: ['previewPages'], props: { heading: "'Your site, live'", subheading: "'Click a tab.'", pages: 'previewPages' }, events: { open: '`Opened ${e.id}`' } },
})
