import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'Stories',
  slug: 'stories',
  description: 'Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.',
  controller: { create: 'createStories', from: '@uispace/core/stories', types: ['Story'] },
  props: [
    { name: 'items', type: 'Story[]', sync: 'setItems' },
    { name: 'index', type: 'number', sync: 'setIndex', optional: true },
    // How long each one stays.
    { name: 'seconds', type: 'number', sync: 'setSeconds', optional: true },
    { name: 'author', type: 'string', sync: 'setAuthor', optional: true },
    { name: 'avatar', type: 'string', sync: 'setAvatar', optional: true },
    { name: 'time', type: 'string', sync: 'setTime', optional: true },
  ],
  events: [
    { name: 'change', type: '{ index: number; item: Story }', option: 'onChange' },
    { name: 'close', type: '{ swiped: boolean }', option: 'onClose' },
    { name: 'end', type: 'object', option: 'onEnd' },
  ],
  slots: [],
  agent: { actions: { go: 'Show a story: pass its index.', pause: 'Pause, or play on.', close: 'Put the stories away.' } },
  mount: 'root',
  template: el('section', { 'data-slot': 'stories', ref: 'root', tabindex: '0', role: 'group', 'aria-roledescription': 'carousel', 'aria-label': 'Stories', ':data-paused': "state.paused ? '' : undefined" }, [
    el('div', { 'data-slot': 'stories-stage' }, [
      each('x', 'state.items', 'x.id', el('figure', { 'data-slot': 'stories-item', ':data-on': "x.on ? '' : undefined", ':aria-hidden': "x.on ? undefined : 'true'" }, [
        when('x.near', el('img', { ':src': 'x.image', ':alt': 'x.alt', draggable: 'false', decoding: 'async' })),
      ])),
      el('div', { 'data-slot': 'stories-bars', 'aria-hidden': 'true' }, [
        each('b', 'state.items', 'b.id', el('span', { ':data-state': "b.on ? 'on' : b.seen ? 'seen' : 'next'" }, [el('i', {})])),
      ]),
      el('header', { 'data-slot': 'stories-head' }, [
        when('state.avatar', el('img', { ':src': 'state.avatar', alt: '', width: '32', height: '32', decoding: 'async' })),
        el('span', {}, [el('b', {}, [text('state.author')]), el('small', {}, [text('state.time')])]),
        el('button', { type: 'button', 'data-slot': 'stories-pause', ':aria-label': "state.paused ? 'Play' : 'Pause'", '@click': 'controller.pause()' }),
        el('button', { type: 'button', 'data-slot': 'stories-close', 'aria-label': 'Close', '@click': 'controller.close()' }),
      ]),
      el('div', { 'data-slot': 'stories-words', 'aria-live': 'polite' }, [
        el('span', { 'data-slot': 'sr-only' }, [text('state.label')]),
        when('state.title', el('b', {}, [text('state.title')])),
        when('state.text', el('p', {}, [text('state.text')])),
      ]),
    ]),
  ]),
  demo: {
    imports: ['tripStories', 'storyAuthor', 'storyFace'],
    props: { items: 'tripStories', author: 'storyAuthor', avatar: 'storyFace', time: "'2 h'" },
    events: { change: '`Story ${e.index + 1}: ${e.item.title}`', close: '`Closed${e.swiped ? " with a swipe" : ""}`', end: '`That was the last one`' },
  },
})
