import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import ImageZoom from '../image-zoom/image-zoom.spec.mjs'
import Lightbox from '../lightbox/lightbox.spec.mjs'

export default defineComponent({
  name: 'PhotoGrid',
  slug: 'photo-grid',
  block: 'Media',
  description: 'A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.',
  controller: { create: 'createPhotoGrid', from: '@uispace/core/blocks/photo-grid', types: ['LightboxItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'cover', type: 'string', sync: 'setCover' },
    { name: 'coverAlt', type: 'string', sync: 'setCoverAlt', optional: true },
    { name: 'photos', type: 'LightboxItem[]', sync: 'setPhotos' },
    { name: 'story', type: 'string', sync: 'setStory', optional: true },
  ],
  events: [
    { name: 'open', type: '{ id: string }', option: 'onOpen' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: { actions: [] },
  mount: 'root',
  template: section('photo-grid', [
    head(),
    el('div', { 'data-slot': 'photo-grid-grid' }, [
      el('figure', { 'data-slot': 'photo-grid-cover' }, [use(ImageZoom, { ':src': 'state.cover', ':alt': 'state.coverAlt' }), el('figcaption', {}, [text('state.story')])]),
      el('div', { 'data-slot': 'photo-grid-rest' }, [use(Lightbox, { ':items': 'state.photos', '@openChange': 'controller.open($event.item, $event.open)' }), el('p', { 'data-slot': 'block-note', 'aria-live': 'polite' }, [text('state.viewing')])]),
    ]),
  ]),
  demo: { imports: ['zoomImage', 'photos'], props: { heading: "'Seven days in Morocco'", subheading: "'A photo story.'", cover: 'zoomImage', coverAlt: "'A spice stall in the souk'", photos: 'photos', story: "'Marrakesh, early morning: the souk before the crowds. Hover the photo to look closer.'" }, events: { open: '`Opened ${e.id}`' } },
})
