import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'BlogFeatured',
  slug: 'blog-featured',
  block: 'Blog',
  description: 'A blog front page: one post featured large beside the next few; choosing a side post brings it to the front with a cross-fade.',
  controller: { create: 'createBlogFeatured', from: '@uispace/core/blocks/blog-featured', types: ['FeaturedPost'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading' },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'posts', type: 'FeaturedPost[]', sync: 'setPosts' },
  ],
  events: [{ name: 'open', type: '{ id: string }', option: 'onOpen' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      feature: 'Bring a side post to the front: pass its id.',
      open: 'Open a post: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'blog-featured', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'block-head' }, [el('h2', {}, [text('state.heading')]), el('p', {}, [text('state.subheading')])]),
    el('div', { 'data-slot': 'blog-featured-grid' }, [
      each('p', 'state.lead', 'p.id', el('article', { 'data-slot': 'blog-featured-lead', '--hue': 'p.hue' }, [
        el('div', { 'data-slot': 'blog-featured-cover', 'aria-hidden': 'true' }, [when('p.image', el('img', { 'data-slot': 'blog-featured-image', ':src': 'p.image', alt: '', draggable: 'false', decoding: 'async' })), el('i'), el('i'), el('span', {}, [text('p.category')])]),
        el('p', { 'data-slot': 'blog-featured-meta' }, [text('p.category'), ' · ', text('p.date'), ' · ', text('p.read')]),
        el('h3', {}, [el('button', { type: 'button', 'data-slot': 'blog-featured-link', '@click': 'controller.open(p.id)' }, [text('p.title')])]),
        el('p', {}, [text('p.excerpt')]),
        el('p', { 'data-slot': 'blog-featured-author' }, [el('span', { 'aria-hidden': 'true' }, [when('p.avatar', el('img', { 'data-slot': 'blog-featured-avatar', ':src': 'p.avatar', alt: '', draggable: 'false', decoding: 'async' })), text('p.initials')]), text('p.author')]),
      ])),
      el('ul', { 'data-slot': 'blog-featured-side' }, [
        each('p', 'state.side', 'p.id', el('li', { '--hue': 'p.hue', '--i': 'p.i' }, [
          el('button', { type: 'button', 'data-slot': 'blog-featured-item', '@click': 'controller.feature(p.id)' }, [
            el('span', { 'data-slot': 'blog-featured-thumb', 'aria-hidden': 'true' }, [when('p.image', el('img', { 'data-slot': 'blog-featured-image', ':src': 'p.image', alt: '', draggable: 'false', decoding: 'async' }))]),
            el('span', {}, [el('small', {}, [text('p.category'), ' · ', text('p.read')]), el('b', {}, [text('p.title')])]),
          ]),
        ])),
      ]),
    ]),
  ]),
  demo: { imports: ['featuredPosts'], props: { heading: "'The uispace journal'", subheading: "'Field notes on motion design, physics and shipping one library to six frameworks.'", posts: 'featuredPosts' }, events: { open: '`Opened ${e.id}`' } },
})
