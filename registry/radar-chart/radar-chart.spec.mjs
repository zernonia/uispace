import { defineComponent, el, text, each, when } from '../spec.mjs'
import { legend, tipRows } from '../_chart-parts.mjs'

export default defineComponent({
  name: 'RadarChart',
  slug: 'radar-chart',
  description: 'Series as shapes over shared axes: they grow out from the centre, morph to new data, hide from the legend, and the axis under the pointer shows each value.',
  controller: { create: 'createRadarChart', from: '@uispace/core/radar-chart', types: ['ChartSeries', 'ChartRow'] },
  props: [
    { name: 'series', type: 'ChartSeries[]', sync: 'setSeries' },
    // One row per axis, with a value for each series id.
    { name: 'data', type: 'ChartRow[]', sync: 'setData' },
    // The value at the outer ring; rounded up from the data when left out.
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Hide or show one series: pass its id.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'radar-chart', ref: 'root' }, [
    legend('radar-chart'),
    el('div', { 'data-slot': 'radar-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      el('svg', { 'data-slot': 'radar-chart-svg', viewBox: '0 0 200 200', 'aria-hidden': 'true' }, [
        each('r', 'state.rings', 'r.id', el('polygon', { 'data-slot': 'radar-chart-ring', ':points': 'r.points' })),
        each('s', 'state.spokes', 's.id', el('line', { 'data-slot': 'radar-chart-spoke', x1: '100', y1: '100', ':x2': 's.x2', ':y2': 's.y2' })),
        each('sh', 'state.shapes', 'sh.id', el('g', { 'data-slot': 'radar-chart-shape', ':data-off': "sh.on ? undefined : ''", '--c': 'sh.color' }, [
          el('polygon', { ':points': 'sh.points' }),
          each('d', 'sh.dots', 'd.id', el('circle', { 'data-slot': 'radar-chart-dot', ':cx': 'd.cx', ':cy': 'd.cy', r: '3', ':data-active': "d.active ? '' : undefined" })),
        ])),
      ]),
      each('a', 'state.axes', 'a.id', el('span', { 'data-slot': 'radar-chart-axis', '--x': 'a.x', '--y': 'a.y', ':data-align': 'a.align', ':data-active': "a.active ? '' : undefined", 'aria-hidden': 'true' }, [text('a.label')])),
      when('state.tip', el('div', { 'data-slot': 'radar-chart-tip', 'aria-hidden': 'true' }, [el('small', {}, [text("state.tip?.label ?? ''")]), tipRows('radar-chart')])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-narrow', before: "<div class=\"scene-chart-head\"><span><small>Team skills</small><b>82 / 100</b></span><em class=\"scene-delta\">↑ 5</em><span class=\"scene-range\">vs industry</span></div>" }, imports: ['skillSeries', 'skillRows', 'shuffleRows'], state: { data: 'skillRows' }, props: { series: 'skillSeries', data: 'data', max: '100' }, controls: [{ label: 'New data', set: ['data', 'shuffleRows(data)'] }] },
})
