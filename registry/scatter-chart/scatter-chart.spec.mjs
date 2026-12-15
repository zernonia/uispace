import { defineComponent, el, text, each, when } from '../spec.mjs'
import { legend } from '../_chart-parts.mjs'

export default defineComponent({
  name: 'ScatterChart',
  slug: 'scatter-chart',
  description: 'Points on two value axes, sized by a third: they pop in one by one, glide to new positions, fade when their series is hidden, and the nearest one shows its values.',
  controller: { create: 'createScatterChart', from: '@uispace/core/scatter-chart', types: ['ChartSeries', 'ScatterPoint'] },
  props: [
    { name: 'series', type: 'ChartSeries[]', sync: 'setSeries' },
    // Points: id, series id, x and y, and an optional size and label.
    { name: 'points', type: 'ScatterPoint[]', sync: 'setPoints' },
    { name: 'xLabel', type: 'string', sync: 'setXLabel', optional: true },
    { name: 'yLabel', type: 'string', sync: 'setYLabel', optional: true },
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
  template: el('figure', { 'data-slot': 'scatter-chart', ref: 'root' }, [
    legend('scatter-chart'),
    el('div', { 'data-slot': 'scatter-chart-frame' }, [
      when('state.yLabel', el('span', { 'data-slot': 'scatter-chart-y-label', 'aria-hidden': 'true' }, [text('state.yLabel')])),
      el('div', { 'data-slot': 'scatter-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
        each('t', 'state.yTicks', 't.id', el('span', { 'data-slot': 'scatter-chart-y-tick', '--at': "t.at + '%'", 'aria-hidden': 'true' }, [text('t.label')])),
        each('t', 'state.xTicks', 't.id', el('span', { 'data-slot': 'scatter-chart-x-tick', '--at': "t.at + '%'", 'aria-hidden': 'true' }, [text('t.label')])),
        each('d', 'state.dots', 'd.id', el('span', { 'data-slot': 'scatter-chart-dot', '--x': 'd.x', '--y': 'd.y', '--s': 'd.s', '--c': 'd.color', '--i': 'd.index', ':data-on': "d.on ? '' : undefined", ':data-active': "d.active ? '' : undefined", 'aria-hidden': 'true' })),
        when('state.tip', el('div', { 'data-slot': 'scatter-chart-tip', '--x': "state.tip?.x ?? '0%'", '--y': "state.tip?.y ?? '0%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
          el('b', {}, [text("state.tip?.label ?? ''")]),
          el('span', {}, [text("state.tip?.xText ?? ''")]),
          el('span', {}, [text("state.tip?.yText ?? ''")]),
        ])),
      ]),
    ]),
    when('state.xLabel', el('p', { 'data-slot': 'scatter-chart-x-label', 'aria-hidden': 'true' }, [text('state.xLabel')])),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em class=\"scene-delta\">↑ 9.2%</em><span class=\"scene-range\">Pipeline, Q3</span></div>" }, imports: ['dealSeries', 'dealPoints', 'jiggle'], state: { points: 'dealPoints' }, props: { series: 'dealSeries', points: 'points', xLabel: "'Days to close'", yLabel: "'Deal size ($k)'" }, controls: [{ label: 'New data', set: ['points', 'jiggle(points)'] }] },
})
