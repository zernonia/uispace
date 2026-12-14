import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'BlogGrid',
  slug: 'blog-grid',
  block: 'Blog',
  description: 'Blog posts in a grid with category chips: choosing one lets the other posts go and the rest settle in.',
  controller: { create: 'createBlogGrid', from: '@uispace/core/blocks/blog-grid', types: ['Post'] },
  props: [
    { name: 'title', type: 'string', sync: 'setTitle' },
    { name: 'subtitle', type: 'string', sync: 'setSubtitle', optional: true },
    { name: 'posts', type: 'Post[]', sync: 'setPosts' },
    // The label of the chip that shows every post.
    { name: 'all', type: 'string', sync: 'setAll', optional: true },
  ],
  events: [{ name: 'open', type: '{ id: string }', option: 'onOpen' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      filter: 'Show one category: pass its name as on the chip.',
      open: 'Open a post: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'blog-grid', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.title')]), el('p', {}, [text('state.subtitle')])]),
    el('div', { 'data-slot': 'blog-grid-chips', role: 'group', 'aria-label': 'Categories' }, [
      each('c', 'state.chips', 'c.id', el('button', { type: 'button', 'data-slot': 'blog-grid-chip', ':aria-pressed': "c.on ? 'true' : 'false'", '@click': 'controller.filter(c.id)' }, [text('c.label')])),
    ]),
    el('ul', { 'data-slot': 'blog-grid-list' }, [
      each('p', 'state.cards', 'p.id', el('li', { 'data-slot': 'blog-grid-card', '--i': 'p.index', '--hue': 'p.hue' }, [
        el('div', { 'data-slot': 'blog-grid-cover', 'aria-hidden': 'true' }, [when('p.image', el('img', { 'data-slot': 'blog-grid-image', ':src': 'p.image', alt: '', draggable: 'false', decoding: 'async' })), el('span', {}, [text('p.category')])]),
        el('div', { 'data-slot': 'blog-grid-body' }, [
          el('p', { 'data-slot': 'blog-grid-meta' }, [text('p.when'), ' · ', text('p.read')]),
          el('h3', {}, [el('button', { type: 'button', 'data-slot': 'blog-grid-link', '@click': 'controller.open(p.id)' }, [text('p.title')])]),
          el('p', { 'data-slot': 'blog-grid-excerpt' }, [text('p.excerpt')]),
          el('p', { 'data-slot': 'blog-grid-author' }, ['By ', text('p.author')]),
        ]),
      ])),
    ]),
  ]),
  demo: { imports: ['posts'], props: { title: "'From the blog'", subtitle: "'Notes on motion, physics and shipping components to six frameworks.'", posts: 'posts' }, events: { open: '`Opened ${e.id}`' } },
})
