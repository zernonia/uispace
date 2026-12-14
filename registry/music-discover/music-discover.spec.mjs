import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import SwipeDeck from '../swipe-deck/swipe-deck.spec.mjs'
import PinList from '../pin-list/pin-list.spec.mjs'

export default defineComponent({
  name: 'MusicDiscover',
  slug: 'music-discover',
  block: 'Media',
  description: 'Discover music: swipe albums right to keep them, left to skip; kept ones pile up in a list you can pin.',
  controller: { create: 'createMusicDiscover', from: '@uispace/core/blocks/music-discover', types: ['SwipeDeckItem', 'PinItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'albums', type: 'SwipeDeckItem[]', sync: 'setAlbums' },
  ],
  events: [
    { name: 'keep', type: '{ id: string }', option: 'onKeep' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: { actions: [] },
  mount: 'root',
  template: section('music-discover', [
    head(),
    el('div', { 'data-slot': 'music-discover-grid' }, [
      el('div', { 'data-slot': 'music-discover-deck' }, [use(SwipeDeck, { ':items': 'state.albums', '@swipe': 'controller.swipe($event.item, $event.dir)' }), el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.tally')])]),
      panel('kept', 'Kept', [
        when('state.empty', el('p', { 'data-slot': 'block-note' }, ['Swipe right on something you like.']), use(PinList, { ':items': 'state.kept' })),
      ]),
    ]),
  ]),
  demo: { imports: ['albums'], props: { heading: "'Find your next album'", subheading: "'Right to keep, left to skip.'", albums: 'albums' }, events: { keep: '`Kept ${e.id}`' } },
})
