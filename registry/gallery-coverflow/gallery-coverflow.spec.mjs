import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import Coverflow from '../coverflow/coverflow.spec.mjs'

export default defineComponent({
  name: 'GalleryCoverflow',
  slug: 'gallery-coverflow',
  block: 'Media',
  description: 'A gallery: covers to flick through, with the one in front described below.',
  controller: { create: 'createGalleryCoverflow', from: '@uispace/core/blocks/gallery-coverflow', types: ['GalleryItem'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'items', type: 'GalleryItem[]', sync: 'setItems' },
  ],
  events: [
    { name: 'change', type: '{ id: string; index: number }', option: 'onChange' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      at: 'Bring a cover to the front by its index.',
    },
  },
  mount: 'root',
  template: section('gallery-coverflow', [
    head(),
    use(Coverflow, { ':items': 'state.items', '@change': 'controller.at($event.index)' }),
    el('div', { 'data-slot': 'gallery-coverflow-caption', 'aria-live': 'polite' }, [
      el('small', {}, [text('state.counter'), ' · ', text('state.meta')]),
      el('h3', {}, [text('state.title')]),
      el('p', {}, [text('state.text')]),
    ]),
  ]),
  demo: { imports: ['galleryItems'], props: { heading: "'Field notes'", subheading: "'A year of photographs, one place at a time.'", items: 'galleryItems' }, events: { change: '`Showing ${e.id}`' } },
})
