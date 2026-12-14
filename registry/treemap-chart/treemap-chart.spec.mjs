import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'TreemapChart',
  slug: 'treemap-chart',
  description: 'Rectangles sized by value in a squarified layout: a tile with children opens into them as the tiles fly to their new places, a breadcrumb leads back up, and the tile under the pointer shows its share.',
  controller: { create: 'createTreemapChart', from: '@uispace/core/treemap-chart', types: ['TreemapNode'] },
  props: [
    // Nodes: label and value, or label and children (nested to any depth); optional color.
    { name: 'data', type: 'TreemapNode[]', sync: 'setData' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      open: 'Open a tile that has children by its index.',
      up: 'Go back up to a depth; 0 is the root.',
      highlight: 'Light one tile by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'treemap-chart', ref: 'root', ':data-shown': "state.shown ? '' : undefined" }, [
    el('nav', { 'data-slot': 'treemap-chart-crumbs', 'aria-label': 'Level' }, [
      each('c', 'state.crumbs', 'c.id', el('button', { type: 'button', 'data-slot': 'treemap-chart-crumb', ':aria-current': "c.last ? 'true' : undefined", ':disabled': 'c.last', '@click': 'controller.up(c.depth)' }, [text('c.label')])),
      el('span', { 'data-slot': 'treemap-chart-total' }, [text('state.total')]),
    ]),
    el('div', { 'data-slot': 'treemap-chart-plot', tabindex: '0', role: 'group', ':aria-label': 'state.summary', ':data-depth': 'state.depth' }, [
      el('div', { 'data-slot': 'treemap-chart-tiles' }, [
        each('t', 'state.tiles', 't.id', el('button', { type: 'button', tabindex: '-1', 'data-slot': 'treemap-chart-tile', '--x': 't.x', '--y': 't.y', '--w': 't.w', '--h': 't.h', '--c': 't.color', '--i': 't.index', ':data-size': 't.size', ':data-open': "t.open ? '' : undefined", ':data-active': "t.active ? '' : undefined", ':data-dim': "t.dim ? '' : undefined", '@click': 'controller.open(t.index)' }, [
          el('b', { 'aria-hidden': 'true' }, [text('t.label')]),
          el('span', { 'data-slot': 'treemap-chart-value', 'aria-hidden': 'true' }, [text('t.value')]),
          when('t.count', el('span', { 'data-slot': 'treemap-chart-count', 'aria-hidden': 'true' }, [text('t.count')])),
          el('span', { 'data-slot': 'sr-only' }, [text('t.aria')]),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'treemap-chart-tip', '--x': "state.tip?.x ?? '0%'", '--y': "state.tip?.y ?? '0%'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        el('b', {}, [text("state.tip?.value ?? ''")]),
        el('span', {}, [text("(state.tip?.share ?? '') + ' of this level'")]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Bundle size</small><b>1.29 MB</b></span><span class=\"scene-range\">Click a tile to open it</span></div>" }, imports: ['bundleTree', 'shuffleTree', 'kilobytes'], state: { data: 'bundleTree' }, props: { data: 'data', label: "'Bundle'", format: 'kilobytes' }, controls: [{ label: 'New data', set: ['data', 'shuffleTree(data)'] }] },
})
