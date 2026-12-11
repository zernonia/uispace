import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'GridLayout',
  slug: 'grid-layout',
  description: 'Draggable, resizable tiles on a column grid after react-grid-layout: a placeholder shows where a tile lands, others move aside and float up, and the tile springs into place.',
  controller: { create: 'createGridLayout', from: '@uiverse/core/grid-layout', types: ['GridItem'] },
  props: [
    // Items: id, x, y, w, h (in grid cells), title, and optional description, value, color, minW, minH, maxW, maxH, static.
    { name: 'items', type: 'GridItem[]', sync: 'setItems' },
    { name: 'cols', type: 'number', sync: 'setCols', optional: true },
    { name: 'rowHeight', type: 'number', sync: 'setRowHeight', optional: true },
    { name: 'gap', type: 'number', sync: 'setGap', optional: true },
  ],
  events: [{ name: 'layoutChange', type: '{ items: GridItem[] }', option: 'onLayoutChange' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'grid-layout', ref: 'root', ':data-dragging': 'state.dragging || undefined' }, [
    el('div', { 'data-slot': 'grid-layout-board', '--cols': 'state.cols', '--col': 'state.col', '--row': 'state.row', '--gap': 'state.gap', '--height': 'state.height' }, [
      when('state.placeholder', el('div', { 'data-slot': 'grid-layout-placeholder', 'aria-hidden': 'true', '--x': "state.placeholder?.x ?? '0'", '--y': "state.placeholder?.y ?? '0'", '--w': "state.placeholder?.w ?? '1'", '--h': "state.placeholder?.h ?? '1'" })),
      each('t', 'state.tiles', 't.id', el('article', { 'data-slot': 'grid-layout-item', ':data-id': 't.id', tabindex: '0', ':aria-label': 't.aria', 'aria-roledescription': 'movable tile', ':data-moving': "t.moving ? '' : undefined", ':data-mode': 't.mode || undefined', ':data-settling': "t.settling ? '' : undefined", ':data-static': "t.locked ? '' : undefined", '--x': 't.x', '--y': 't.y', '--w': 't.w', '--h': 't.h', '--dx': 't.dx', '--dy': 't.dy', '--pw': 't.pw', '--ph': 't.ph', '--c': 't.color', '--i': 't.index' }, [
        el('header', { 'data-slot': 'grid-layout-handle' }, [
          el('span', { 'data-slot': 'grid-layout-grip', 'aria-hidden': 'true' }),
          el('b', {}, [text('t.title')]),
        ]),
        when('t.value', el('strong', { 'data-slot': 'grid-layout-value' }, [text('t.value')])),
        when('t.description', el('p', { 'data-slot': 'grid-layout-description' }, [text('t.description')])),
        when('!t.locked', el('span', { 'data-slot': 'grid-layout-resize', 'aria-hidden': 'true' })),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-canvas' }, imports: ['gridTiles'], props: { items: 'gridTiles', cols: '6', rowHeight: '76' } },
})
