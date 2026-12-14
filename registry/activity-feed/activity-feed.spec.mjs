import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import RelativeTime from '../relative-time/relative-time.spec.mjs'
import ReactionBar from '../reaction-bar/reaction-bar.spec.mjs'
import Loader from '../loader/loader.spec.mjs'

export default defineComponent({
  name: 'ActivityFeed',
  slug: 'activity-feed',
  block: 'Social',
  description: 'An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.',
  controller: { create: 'createActivityFeed', from: '@uispace/core/blocks/activity-feed', types: ['FeedItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'items', type: 'FeedItem[]', sync: 'setItems' },
    { name: 'pageSize', type: 'number', sync: 'setPageSize', optional: true },
    { name: 'delay', type: 'number', sync: 'setDelay', optional: true },
  ],
  events: [
    { name: 'more', type: '{ shown: number }', option: 'onMore' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      more: 'Load the next page of activity.',
    },
  },
  mount: 'root',
  template: section('activity-feed', [
    head(),
    el('div', { 'data-slot': 'activity-feed-card', ':aria-busy': "state.loading ? 'true' : 'false'" }, [
      el('ul', {}, [
        each('x', 'state.list', 'x.id', el('li', {}, [
          el('span', { 'data-slot': 'social-post-avatar', 'aria-hidden': 'true' }, [when('x.avatar', el('img', { ':src': 'x.avatar', alt: '', decoding: 'async' })), text('x.initials')]),
          el('div', {}, [
            el('p', {}, [el('b', {}, [text('x.who')]), ' ', text('x.action'), ' ', el('b', {}, [text('x.target')])]),
            el('small', {}, [use(RelativeTime, { ':date': 'x.at' })]),
            use(ReactionBar, { ':reactions': 'x.reactions' }),
          ]),
        ])),
      ]),
      when('state.loading', el('div', { 'data-slot': 'activity-feed-loading' }, [use(Loader, { label: 'Loading activity', size: 'sm' })])),
      when('state.more', el('button', { type: 'button', 'data-slot': 'button', 'data-variant': 'outline', ':disabled': 'state.loading', '@click': 'controller.more()' }, [text('state.moreLabel')])),
      when('state.end', el('p', { 'data-slot': 'block-note' }, ['That’s everything.'])),
    ]),
  ]),
  demo: { imports: ['feedItems'], props: { heading: "'What’s happening'", subheading: "'Across your workspace.'", items: 'feedItems' }, events: { more: '`Showing ${e.shown}`' } },
})
