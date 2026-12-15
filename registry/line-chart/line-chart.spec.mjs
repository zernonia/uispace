import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'LineChart',
  slug: 'line-chart',
  description: 'A line that draws itself in over a soft area, with a crosshair and value that follow the pointer or the arrow keys.',
  controller: { create: 'createLineChart', from: '@uispace/core/line-chart', types: ['ChartDatum'] },
  props: [
    { name: 'data', type: 'ChartDatum[]', sync: 'setData' },
    // Intl.NumberFormat options for values and the scale.
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'line-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'line-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'line-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('svg', { 'data-slot': 'line-chart-svg', viewBox: '0 0 600 240', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        el('defs', {}, [
          el('linearGradient', { ':id': 'state.grad', x1: '0', y1: '0', x2: '0', y2: '1' }, [
            el('stop', { 'data-slot': 'line-chart-stop-top', offset: '0' }),
            el('stop', { 'data-slot': 'line-chart-stop-bottom', offset: '1' }),
          ]),
        ]),
        el('path', { 'data-slot': 'line-chart-area', ':d': 'state.area', ':fill': 'state.fill' }),
        el('path', { 'data-slot': 'line-chart-line', ':d': 'state.line' }),
      ]),
      when('state.tip', el('div', { 'data-slot': 'line-chart-cursor', '--x': "(state.tip?.x ?? 0) + '%'", '--y': "(state.tip?.y ?? 0) + '%'", 'aria-hidden': 'true' }, [
        el('span', { 'data-slot': 'line-chart-dot' }),
        el('span', { 'data-slot': 'line-chart-tip' }, [el('small', {}, [text("state.tip?.label ?? ''")]), el('b', {}, [text("state.tip?.value ?? ''")])]),
      ])),
    ]),
    el('div', { 'data-slot': 'line-chart-labels', 'aria-hidden': 'true' }, [
      each('l', 'state.labels', 'l.id', el('span', { 'data-slot': 'line-chart-label', '--x': "l.x + '%'" }, [text('l.label')])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Daily visitors</small><b>3,214</b></span><em class=\"scene-delta\">↑ 4.6%</em><span class=\"scene-range\">This week</span></div>" }, imports: ['visitors', 'shuffle'], state: { data: 'visitors' }, props: { data: 'data' }, controls: [{ label: 'New data', set: ['data', 'shuffle(data)'] }] },
})
