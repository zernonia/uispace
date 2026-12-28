import { defineComponent, el, when, text } from '../spec.mjs'

export default defineComponent({
  name: 'ImageZoom',
  slug: 'image-zoom',
  description: 'Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.',
  controller: { create: 'createImageZoom', from: '@uispace/core/image-zoom', types: [] },
  props: [
    { name: 'src', type: 'string', sync: 'setSrc' },
    { name: 'alt', type: 'string', sync: 'setAlt', optional: true },
    { name: 'zoom', type: 'number', sync: 'setZoom', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'image-zoom', ref: 'root', ':data-active': "state.active ? '' : undefined" }, [
    el('img', { 'data-slot': 'image-zoom-image', ':src': 'state.src', ':alt': 'state.alt', draggable: 'false' }),
    when('state.active',
      el('div', { 'data-slot': 'image-zoom-lens', 'aria-hidden': 'true' }, [
        el('span', { 'data-slot': 'image-zoom-level' }, [text('state.zoom'), '×']),
      ])),
  ]),
  demo: { imports: ['zoomImage'], props: { src: 'zoomImage', alt: "'Spices, baskets and dried flowers on a market stall'" } },
})
