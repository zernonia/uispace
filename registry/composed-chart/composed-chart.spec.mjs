import { defineComponent, el, text, each, when } from '../spec.mjs'
import { tipRows } from '../_chart-parts.mjs'

export default defineComponent({
  name: 'ComposedChart',
  slug: 'composed-chart',
  description: 'Bars, lines and areas on one axis: everything grows from the baseline and morphs to new data, hiding a series re-flows the rest, and the column under the pointer lists every value.',
  controller: { create: 'createComposedChart', from: '@uispace/core/composed-chart', types: ['ComposedSeries', 'ChartRow'] },
  props: [
    // Series: id, label, kind ('bar', 'line' or 'area'), optional color and dashed.
    { name: 'series', type: 'ComposedSeries[]', sync: 'setSeries' },
    { name: 'data', type: 'ChartRow[]', sync: 'setData' },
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
  template: el('figure', { 'data-slot': 'composed-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'composed-chart-legend', role: 'group', 'aria-label': 'Series' }, [
      each('l', 'state.legend', 'l.id', el('button', { type: 'button', 'data-slot': 'composed-chart-legend-item', ':data-kind': 'l.kind', ':aria-pressed': "l.on ? 'true' : 'false'", '--c': 'l.color', '@click': 'controller.toggle(l.id)' }, [
        el('span', { 'data-slot': 'composed-chart-swatch', 'aria-hidden': 'true' }),
        text('l.label'),
      ])),
    ]),
    el('div', { 'data-slot': 'composed-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary', '--bars': 'state.barCount' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'composed-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('div', { 'data-slot': 'composed-chart-groups', 'aria-hidden': 'true' }, [
        each('g', 'state.groups', 'g.id', el('div', { 'data-slot': 'composed-chart-group', ':data-active': "g.active ? '' : undefined" }, [
          el('div', { 'data-slot': 'composed-chart-bars' }, [
            each('b', 'g.bars', 'b.id', el('span', { 'data-slot': 'composed-chart-bar', '--c': 'b.color', '--top': 'b.top', '--h': 'b.h', '--j': 'b.index', ':data-off': "b.on ? undefined : ''" })),
          ]),
          el('span', { 'data-slot': 'composed-chart-label', ':data-edge': 'g.edge' }, [text('g.label')]),
        ])),
      ]),
      el('svg', { 'data-slot': 'composed-chart-svg', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        el('defs', {}, [
          each('p', 'state.lines', 'p.id', el('linearGradient', { ':id': 'p.grad', x1: '0', y1: '0', x2: '0', y2: '1', '--c': 'p.color' }, [
            el('stop', { 'data-slot': 'composed-chart-stop-top', offset: '0' }),
            el('stop', { 'data-slot': 'composed-chart-stop-bottom', offset: '1' }),
          ])),
        ]),
        each('p', 'state.lines', 'p.id', el('g', { 'data-slot': 'composed-chart-series', ':data-off': "p.on ? undefined : ''", ':data-dashed': "p.dashed ? '' : undefined", '--c': 'p.color' }, [
          when('p.area', el('path', { 'data-slot': 'composed-chart-area', ':d': 'p.area', ':fill': 'p.fill' })),
          el('path', { 'data-slot': 'composed-chart-line', ':d': 'p.line' }),
        ])),
      ]),
      el('div', { 'data-slot': 'composed-chart-dots', 'aria-hidden': 'true' }, [
        each('p', 'state.lines', 'p.id', el('div', { 'data-slot': 'composed-chart-dot-row', ':data-off': "p.on ? undefined : ''", '--c': 'p.color' }, [
          each('d', 'p.dots', 'd.id', el('span', { 'data-slot': 'composed-chart-dot', '--x': 'd.x', '--y': 'd.y', ':data-active': "d.active ? '' : undefined" })),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'composed-chart-tip', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        tipRows('composed-chart'),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Revenue, costs and profit</small><b>$212k</b></span><em class=\"scene-delta\">↑ 14.2%</em><span class=\"scene-range\">Jan – Aug</span></div>" }, imports: ['composedSeries', 'composedRows', 'shuffleRows', 'usdWhole'], state: { data: 'composedRows' }, props: { series: 'composedSeries', data: 'data', format: 'usdWhole' }, controls: [{ label: 'New data', set: ['data', 'shuffleRows(data)'] }] },
})
