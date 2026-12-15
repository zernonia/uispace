import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'BoxPlotChart',
  slug: 'box-plot-chart',
  description: 'The spread of each group: quartile boxes open out from the median, whiskers reach the furthest points within range, outliers sit as dots, and the group under the pointer lists its five numbers.',
  controller: { create: 'createBoxPlotChart', from: '@uispace/core/box-plot-chart', types: ['BoxGroup'] },
  props: [
    // Groups: label and raw values; or label, min, q1, median, q3 and max.
    { name: 'data', type: 'BoxGroup[]', sync: 'setData' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'box-plot-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'box-plot-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'box-plot-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('div', { 'data-slot': 'box-plot-chart-groups', 'aria-hidden': 'true' }, [
        each('b', 'state.boxes', 'b.id', el('div', { 'data-slot': 'box-plot-chart-group', '--c': 'b.color', '--i': 'b.index', '--max': 'b.max', '--q3': 'b.q3', '--median': 'b.median', '--q1': 'b.q1', '--min': 'b.min', ':data-active': "b.active ? '' : undefined", ':data-dim': "b.dim ? '' : undefined" }, [
          el('span', { 'data-slot': 'box-plot-chart-whisker' }),
          el('span', { 'data-slot': 'box-plot-chart-box' }),
          el('span', { 'data-slot': 'box-plot-chart-median' }),
          each('o', 'b.outliers', 'o.id', el('span', { 'data-slot': 'box-plot-chart-outlier', '--y': 'o.y' })),
          el('span', { 'data-slot': 'box-plot-chart-label' }, [text('b.label')]),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'box-plot-chart-tip', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        each('r', '(state.tip?.rows ?? [])', 'r.id', el('p', { 'data-slot': 'box-plot-chart-tip-row' }, [el('span', {}, [text('r.label')]), el('b', {}, [text('r.value')])])),
        when('state.tip?.extra', el('em', {}, [text("state.tip?.extra ?? ''")])),
      ])),
    ]),
    when('state.label', el('figcaption', { 'data-slot': 'box-plot-chart-caption' }, [text('state.label')])),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span class=\"scene-range\">Last hour</span></div>" }, imports: ['responseTimes', 'shuffleGroups', 'millis'], state: { data: 'responseTimes' }, props: { data: 'data', label: "'Milliseconds, 40 requests each'", format: 'millis' }, controls: [{ label: 'New data', set: ['data', 'shuffleGroups(data)'] }] },
})
