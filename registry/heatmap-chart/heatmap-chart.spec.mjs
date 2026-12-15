import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'HeatmapChart',
  slug: 'heatmap-chart',
  description: 'Days as a grid of weeks shaded by value, like a contribution graph: columns ripple in, and the day under the pointer or the arrow keys shows its date and value.',
  controller: { create: 'createHeatmapChart', from: '@uispace/core/heatmap-chart', types: ['HeatDatum'] },
  props: [
    // One entry per day: an ISO date and a value. Missing days count as zero.
    { name: 'data', type: 'HeatDatum[]', sync: 'setData' },
    // What a value counts, e.g. "contributions".
    { name: 'unit', type: 'string', sync: 'setUnit', optional: true },
    // How many shades above empty.
    { name: 'levels', type: 'number', sync: 'setLevels', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'heatmap-chart', ref: 'root', ':data-shown': "state.shown ? '' : undefined", '--weeks': 'state.weeks' }, [
    el('div', { 'data-slot': 'heatmap-chart-scroll' }, [
      el('div', { 'data-slot': 'heatmap-chart-months', 'aria-hidden': 'true' }, [each('m', 'state.months', 'm.id', el('span', { '--col': 'm.col' }, [text('m.label')]))]),
      el('div', { 'data-slot': 'heatmap-chart-body' }, [
        el('div', { 'data-slot': 'heatmap-chart-days', 'aria-hidden': 'true' }, [el('span', {}, ['']), el('span', {}, ['Mon']), el('span', {}, ['']), el('span', {}, ['Wed']), el('span', {}, ['']), el('span', {}, ['Fri']), el('span', {}, [''])]),
        el('div', { 'data-slot': 'heatmap-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
          each('c', 'state.cells', 'c.id', el('span', { 'data-slot': 'heatmap-chart-cell', '--col': 'c.col', '--row': 'c.row', '--p': 'c.p', '--delay': 'c.delay', ':data-level': 'c.level', ':data-active': "c.active ? '' : undefined", 'aria-hidden': 'true' })),
          when('state.tip', el('div', { 'data-slot': 'heatmap-chart-tip', '--col': 'state.tip?.col ?? 1', '--row': 'state.tip?.row ?? 1', ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [el('b', {}, [text("state.tip?.text ?? ''")]), el('small', {}, [text("state.tip?.date ?? ''")])])),
        ]),
      ]),
    ]),
    el('figcaption', { 'data-slot': 'heatmap-chart-footer' }, [
      el('span', {}, [text('state.total')]),
      el('span', { 'data-slot': 'heatmap-chart-key', 'aria-hidden': 'true' }, ['Less', each('k', 'state.scale', 'k.id', el('i', { '--p': 'k.p' })), 'More']),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-wide', before: "<div class=\"scene-chart-head\"><span><small>Contributions</small><b>845</b></span><em class=\"scene-delta\">↑ 31%</em><span class=\"scene-range\">Last 6 months</span></div>" }, imports: ['activity'], props: { data: 'activity', unit: "'commits'" } },
})
