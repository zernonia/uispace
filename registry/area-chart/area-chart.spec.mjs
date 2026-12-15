import { defineComponent, el, text, each, when } from '../spec.mjs'
import { legend, tipRows } from '../_chart-parts.mjs'

export default defineComponent({
  name: 'AreaChart',
  slug: 'area-chart',
  description: 'Series as soft areas, stacked or overlapping: they grow from the baseline, morph to new data, hide from the legend, and a crosshair glides between points.',
  controller: { create: 'createAreaChart', from: '@uispace/core/area-chart', types: ['ChartSeries', 'ChartRow'] },
  props: [
    // The series to draw, in order: id, label and an optional colour.
    { name: 'series', type: 'ChartSeries[]', sync: 'setSeries' },
    // One row per point on the x axis, with a value for each series id.
    { name: 'data', type: 'ChartRow[]', sync: 'setData' },
    { name: 'stacked', type: 'boolean', sync: 'setStacked', optional: true },
    { name: 'curve', type: "'smooth' | 'linear'", sync: 'setCurve', optional: true },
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
  template: el('figure', { 'data-slot': 'area-chart', ref: 'root' }, [
    legend('area-chart'),
    el('div', { 'data-slot': 'area-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'area-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('svg', { 'data-slot': 'area-chart-svg', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        el('defs', {}, [
          each('p', 'state.paths', 'p.id', el('linearGradient', { ':id': 'p.grad', x1: '0', y1: '0', x2: '0', y2: '1', '--c': 'p.color' }, [
            el('stop', { 'data-slot': 'area-chart-stop-top', offset: '0' }),
            el('stop', { 'data-slot': 'area-chart-stop-bottom', offset: '1' }),
          ])),
        ]),
        each('p', 'state.paths', 'p.id', el('g', { 'data-slot': 'area-chart-series', ':data-off': "p.on ? undefined : ''", '--c': 'p.color' }, [
          el('path', { 'data-slot': 'area-chart-area', ':d': 'p.area', ':fill': 'p.fill' }),
          el('path', { 'data-slot': 'area-chart-line', ':d': 'p.line' }),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'area-chart-cursor', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
        each('r', '(state.tip?.rows ?? [])', 'r.id', el('span', { 'data-slot': 'area-chart-dot', '--y': "r.y + '%'", '--c': 'r.color' })),
        el('div', { 'data-slot': 'area-chart-tip' }, [el('small', {}, [text("state.tip?.label ?? ''")]), tipRows('area-chart')]),
      ])),
    ]),
    el('div', { 'data-slot': 'area-chart-labels', 'aria-hidden': 'true' }, [
      each('l', 'state.labels', 'l.id', el('span', { 'data-slot': 'area-chart-label', '--x': "l.x + '%'", ':data-edge': 'l.edge', ':data-minor': "l.minor ? '' : undefined" }, [text('l.label')])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Visitors by channel</small><b>184,920</b></span><em class=\"scene-delta\">↑ 12.4%</em><span class=\"scene-range\">Jan – Sep</span></div>" }, imports: ['trafficSeries', 'trafficRows', 'shuffleRows'], state: { data: 'trafficRows' }, props: { series: 'trafficSeries', data: 'data', stacked: 'true' }, controls: [{ label: 'New data', set: ['data', 'shuffleRows(data)'] }] },
})
