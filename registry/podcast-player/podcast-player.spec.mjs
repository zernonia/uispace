import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import AudioPlayer from '../audio-player/audio-player.spec.mjs'

export default defineComponent({
  name: 'PodcastPlayer',
  slug: 'podcast-player',
  block: 'Media',
  description: 'A podcast player: the episode playing with its art and player, and the episodes to pick from.',
  controller: { create: 'createPodcastPlayer', from: '@uiverse/core/blocks/podcast-player', types: ['PlayerEpisode'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'show', type: 'string', sync: 'setShow' },
    { name: 'src', type: 'string', sync: 'setSrc' },
    { name: 'episodes', type: 'PlayerEpisode[]', sync: 'setEpisodes' },
    { name: 'current', type: 'string', sync: 'setCurrent', optional: true },
  ],
  events: [
    { name: 'pick', type: '{ id: string }', option: 'onPick' },
  ],
  slots: [],
  mount: 'root',
  template: section('podcast-player', [
    head(),
    el('div', { 'data-slot': 'podcast-player-grid', ':data-playing': "state.playing ? '' : undefined" }, [
      el('div', { 'data-slot': 'podcast-player-now' }, [
        el('div', { 'data-slot': 'podcast-player-art', 'aria-hidden': 'true' }, [when('state.image', el('img', { ':src': 'state.image', alt: '', decoding: 'async' })), el('i'), el('i'), el('i')]),
        el('p', {}, [el('small', {}, [text('state.show'), ' · ', text('state.number')]), el('b', {}, [text('state.title')])]),
        use(AudioPlayer, { ':src': 'state.src', ':track': 'state.track', '@playChange': 'controller.playing($event.playing)' }),
      ]),
      el('ol', { 'data-slot': 'podcast-player-list' }, [
        each('e', 'state.list', 'e.id', el('li', {}, [el('button', { type: 'button', ':aria-current': "e.on ? 'true' : undefined", '@click': 'controller.pick(e.id)' }, [
          el('span', { 'aria-hidden': 'true' }, [text('e.number')]),
          el('span', { 'data-slot': 'sr-only' }, [text('e.label')]),
          el('span', { 'aria-hidden': 'true' }, [el('b', {}, [text('e.title')]), el('small', {}, [text('e.meta')])]),
        ])])),
      ]),
    ]),
  ]),
  demo: { imports: ['demoTone', 'playerEpisodes'], props: { heading: "'Listen'", subheading: "'New episodes every Thursday.'", show: "'Spring Loaded'", src: 'demoTone', episodes: 'playerEpisodes' }, events: { pick: '`Episode ${e.id}`' } },
})
