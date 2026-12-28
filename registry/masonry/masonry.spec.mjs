import { defineComponent, el, text, each, when, slot } from '../spec.mjs'

export default defineComponent({
  name: 'Masonry',
  slug: 'masonry',
  description: 'Photos, notes and cards of any height in even columns, with no gaps. Tiles glide to their new places when you filter, add or resize, and more load as you near the end.',
  controller: { create: 'createMasonry', from: '@uispace/core/masonry', types: ['MasonryItem', 'MasonryPack'] },
  props: [
    { name: 'items', type: 'MasonryItem[]', sync: 'setItems' },
    // The least a column may be, in pixels: as many as fit are used.
    { name: 'columnWidth', type: 'number', sync: 'setColumnWidth', optional: true },
    { name: 'maxColumns', type: 'number', sync: 'setMaxColumns', optional: true },
    { name: 'gap', type: 'number', sync: 'setGap', optional: true },
    { name: 'pack', type: 'MasonryPack', sync: 'setPack', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'endReached', type: '{ count: number }', option: 'onEndReached' }],
  // Your own tile: it gets its item (the loop calls it x, so the name doesn't hide the slot's).
  slots: [{ name: 'item', arg: { name: 'item', type: 'MasonryItem' } }],
  agent: { actions: [] },
  mount: 'root',
  template: el('div', { 'data-slot': 'masonry', ref: 'root', role: 'list', ':aria-label': 'state.label || undefined', '--masonry-min': 'state.min', '--masonry-gap': 'state.gap' }, [
    each('x', 'state.items', 'x.id', el('div', { 'data-slot': 'masonry-item', role: 'listitem', ':data-id': 'x.id' }, [
      slot('item', 'x', [
        el('article', { 'data-slot': 'masonry-card', '--tint': "x.color ?? ''", ':data-tinted': "x.color ? '' : undefined" }, [
          when('x.image', el('img', { 'data-slot': 'masonry-image', ':src': "x.image ?? ''", ':alt': "x.alt ?? ''", ':width': 'x.width', ':height': 'x.height', draggable: 'false', decoding: 'async' })),
          when('x.title || x.text || x.meta', el('div', { 'data-slot': 'masonry-words' }, [
            when('x.title', el('b', { 'data-slot': 'masonry-title' }, [text("x.title ?? ''")])),
            when('x.text', el('p', { 'data-slot': 'masonry-text' }, [text("x.text ?? ''")])),
            when('x.meta', el('small', { 'data-slot': 'masonry-meta' }, [text("x.meta ?? ''")])),
          ])),
          when('x.href', el('a', { 'data-slot': 'masonry-link', ':href': "x.href ?? ''", ':aria-label': "x.title ?? x.alt ?? 'Open'" })),
        ]),
      ]),
    ])),
    el('span', { 'data-slot': 'masonry-end', 'aria-hidden': 'true' }),
  ]),
  demo: {
    imports: ['tripWall', 'shuffled', 'wallOf'],
    state: { wall: 'tripWall' },
    props: { items: 'wall', columnWidth: '150', maxColumns: '4', gap: '14', label: "'Ten days, saved'" },
    controls: [
      { label: 'Shuffle', set: ['wall', 'shuffled(wall)'] },
      { label: 'Photos', set: ['wall', "wallOf('photos')"] },
      { label: 'Notes', set: ['wall', "wallOf('notes')"] },
      { label: 'Everything', set: ['wall', 'tripWall'] },
    ],
  },
})
