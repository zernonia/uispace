import { defineComponent, el, text, each, when } from '../spec.mjs'
import { legend, tipRows } from '../_chart-parts.mjs'

export default defineComponent({
  name: 'ColumnChart',
  slug: 'column-chart',
  description: 'Columns for several series, grouped or stacked: they grow in turn, spring to new values, re-flow when a series is hidden, and show every value for the group under the pointer.',
  controller: { create: 'createColumnChart', from: '@uispace/core/column-chart', types: ['ChartSeries', 'ChartRow'] },
  props: [
    { name: 'series', type: 'ChartSeries[]', sync: 'setSeries' },
    { name: 'data', type: 'ChartRow[]', sync: 'setData' },
    { name: 'stacked', type: 'boolean', sync: 'setStacked', optional: true },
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
  template: el('figure', { 'data-slot': 'column-chart', ref: 'root', ':data-stacked': "state.stacked ? '' : undefined" }, [
    legend('column-chart'),
    el('div', { 'data-slot': 'column-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'column-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('div', { 'data-slot': 'column-chart-groups', 'aria-hidden': 'true' }, [
        each('g', 'state.groups', 'g.id', el('div', { 'data-slot': 'column-chart-group', ':data-active': "g.active ? '' : undefined", ':data-dim': "g.dim ? '' : undefined", '--i': 'g.index' }, [
          el('div', { 'data-slot': 'column-chart-bars' }, [
            each('b', 'g.bars', 'b.id', el('span', { 'data-slot': 'column-chart-bar', '--c': 'b.color', '--h': 'b.h', '--b': 'b.b', ':data-off': "b.on ? undefined : ''", '--j': 'b.index' })),
          ]),
          el('span', { 'data-slot': 'column-chart-label' }, [text('g.label')]),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'column-chart-tip', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        tipRows('column-chart'),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Revenue by stream</small><b>$412,600</b></span><em class=\"scene-delta\">↑ 8.1%</em><span class=\"scene-range\">By quarter</span></div>" }, imports: ['revenueSeries', 'revenueRows', 'shuffleRows'], state: { data: 'revenueRows', stacked: 'false' }, props: { series: 'revenueSeries', data: 'data', stacked: 'stacked' }, controls: [{ label: 'New data', set: ['data', 'shuffleRows(data)'] }, { label: 'Stack or group', set: ['stacked', '!stacked'] }] },
})
