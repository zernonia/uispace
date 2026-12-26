import { defineComponent, el, text } from '../spec.mjs'

export default defineComponent({
  name: 'ImageLens',
  slug: 'image-lens',
  description: 'A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.',
  controller: { create: 'createImageLens', from: '@uispace/core/image-lens', types: [] },
  props: [
    { name: 'src', type: 'string', sync: 'setSrc' },
    { name: 'alt', type: 'string', sync: 'setAlt' },
    // A larger file for the lens, so the detail is real.
    { name: 'large', type: 'string', sync: 'setLarge', optional: true },
    { name: 'zoom', type: 'number', sync: 'setZoom', optional: true },
    { name: 'size', type: 'number', sync: 'setSize', optional: true },
  ],
  events: [{ name: 'zoomChange', type: '{ zoom: number }', option: 'onZoomChange' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'image-lens', ref: 'root', tabindex: '0', role: 'group', ':aria-label': 'state.hint', ':data-on': "state.on ? '' : undefined" }, [
    el('img', { 'data-slot': 'image-lens-picture', ':src': 'state.src', ':alt': 'state.alt', draggable: 'false', decoding: 'async' }),
    el('span', { 'data-slot': 'image-lens-clip', 'aria-hidden': 'true' }, [
      el('span', { 'data-slot': 'image-lens-glass' }, [el('img', { ':src': 'state.large', alt: '', draggable: 'false', decoding: 'async' })]),
    ]),
    el('output', { 'data-slot': 'image-lens-zoom', 'aria-hidden': 'true' }, [text('state.zoom'), '×']),
  ]),
  demo: { imports: ['lensPhoto', 'lensLarge'], props: { src: 'lensPhoto', large: 'lensLarge', alt: "'A pair of red running shoes'" }, events: { zoomChange: '`${e.zoom}× closer`' } },
})
