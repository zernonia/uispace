import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'NotFound',
  slug: 'not-found',
  block: 'Error',
  description: 'A 404 page with big digits that lean toward the pointer, a search field and a few places to go instead.',
  controller: { create: 'createNotFound', from: '@uispace/core/blocks/not-found', types: ['PageLink'] },
  props: [
    { name: 'code', type: 'string', sync: 'setCode', optional: true },
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'links', type: 'PageLink[]', sync: 'setLinks', optional: true },
    { name: 'placeholder', type: 'string', sync: 'setPlaceholder', optional: true },
  ],
  events: [
    { name: 'find', type: '{ query: string }', option: 'onFind' },
    { name: 'navigate', type: '{ id: string }', option: 'onNavigate' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      navigate: 'Go to one of the suggested places: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'not-found', 'data-block': '', ref: 'root' }, [
    el('div', { 'data-slot': 'not-found-layout' }, [
      el('p', { 'data-slot': 'not-found-code' }, [
        el('span', { 'data-slot': 'sr-only' }, [text("'Error ' + state.code")]),
        each('d', 'state.digits', 'd.id', el('span', { 'data-slot': 'not-found-digit', 'aria-hidden': 'true', '--i': 'd.index' }, [text('d.d')])),
      ]),
      el('h1', {}, [text('state.title')]),
      el('p', { 'data-slot': 'not-found-subtitle' }, [text('state.subtitle')]),
      el('form', { 'data-slot': 'not-found-search', role: 'search' }, [
        el('input', { type: 'search', name: 'q', 'aria-label': 'Search the site', ':placeholder': 'state.placeholder' }),
        el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid' }, ['Search']),
      ]),
      when('state.links.length', el('ul', { 'data-slot': 'not-found-links' }, [
        each('l', 'state.links', 'l.id', el('li', {}, [
          el('button', { type: 'button', 'data-slot': 'not-found-link', '@click': 'controller.navigate(l.id)' }, [
            el('strong', {}, [text('l.label')]),
            el('span', {}, [text('l.text')]),
          ]),
        ])),
      ])),
    ]),
  ]),
  demo: { imports: ['lostLinks'], props: { title: "'This page drifted off'", subtitle: "'The link may be old, or the page moved. Try a search, or start from one of these.'", links: 'lostLinks' }, events: { find: '`Searched ${e.query}`', navigate: '`Went to ${e.id}`' } },
})
