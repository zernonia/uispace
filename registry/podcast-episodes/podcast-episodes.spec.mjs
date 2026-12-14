import { defineComponent, el, text, each, when } from '../spec.mjs'

const play = (e) => el('button', { type: 'button', 'data-slot': 'podcast-episodes-play', ':aria-pressed': `${e}.on ? 'true' : 'false'`, ':aria-label': `${e}.label`, '@click': `controller.toggle(${e}.id)` }, [el('i', { 'aria-hidden': 'true' })])
const eq = el('span', { 'data-slot': 'podcast-episodes-eq', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i'), el('i')])

export default defineComponent({
  name: 'PodcastEpisodes',
  slug: 'podcast-episodes',
  block: 'Media',
  description: 'A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.',
  controller: { create: 'createPodcastEpisodes', from: '@uispace/core/blocks/podcast-episodes', types: ['Episode'] },
  props: [
    { name: 'show', type: 'string', sync: 'setShow' },
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'episodes', type: 'Episode[]', sync: 'setEpisodes' },
  ],
  events: [{ name: 'play', type: '{ id: string; playing: boolean }', option: 'onPlay' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Play or pause an episode: pass its id.',
    },
  },
  mount: 'root',
  template: el('section', { 'data-slot': 'podcast-episodes', 'data-block': '', ref: 'root', ':data-visible': "state.visible ? '' : undefined" }, [
    el('header', { 'data-slot': 'podcast-episodes-head' }, [el('p', { 'data-slot': 'block-eyebrow' }, [text('state.show')]), el('h2', {}, [text('state.heading')])]),
    each('e', 'state.lead', 'e.id', el('article', { 'data-slot': 'podcast-episodes-lead', '--hue': 'e.hue', ':data-playing': "e.on ? '' : undefined" }, [
      el('div', { 'data-slot': 'podcast-episodes-cover' }, [when('e.image', el('img', { 'data-slot': 'podcast-episodes-image', ':src': 'e.image', alt: '', draggable: 'false', decoding: 'async' })), el('b', {}, [text('e.number')]), eq]),
      el('div', { 'data-slot': 'podcast-episodes-body' }, [
        el('small', {}, [text('e.no'), ' · ', text('e.date')]),
        el('h3', {}, [text('e.title')]),
        el('p', {}, [text('e.text')]),
        el('div', { 'data-slot': 'podcast-episodes-bar' }, [play('e'), el('span', { 'data-slot': 'podcast-episodes-progress', '--pct': 'e.pct' }), el('small', {}, [text('e.time')])]),
      ]),
    ])),
    el('ol', { 'data-slot': 'podcast-episodes-list' }, [
      each('e', 'state.rest', 'e.id', el('li', { '--hue': 'e.hue', '--i': 'e.i', ':data-playing': "e.on ? '' : undefined" }, [
        el('div', { 'data-slot': 'podcast-episodes-thumb' }, [when('e.image', el('img', { 'data-slot': 'podcast-episodes-image', ':src': 'e.image', alt: '', draggable: 'false', decoding: 'async' })), el('b', {}, [text('e.number')]), eq]),
        el('div', { 'data-slot': 'podcast-episodes-row' }, [
          el('b', {}, [text('e.title')]),
          el('small', {}, [text('e.date'), ' · ', text('e.time')]),
          el('span', { 'data-slot': 'podcast-episodes-progress', '--pct': 'e.pct' }),
        ]),
        play('e'),
      ])),
    ]),
  ]),
  demo: { imports: ['episodes'], props: { show: "'Spring Loaded · a podcast'", heading: "'Latest episodes'", episodes: 'episodes' }, events: { play: '`${e.playing ? "Playing" : "Paused"} ${e.id}`' } },
})
