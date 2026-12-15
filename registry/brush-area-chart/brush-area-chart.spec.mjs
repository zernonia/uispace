import { defineComponent, el, text, each, when } from '../spec.mjs'
import { legend } from '../_chart-parts.mjs'

export default defineComponent({
  name: 'BrushAreaChart',
  slug: 'brush-area-chart',
  description: 'A long series with a brush: an overview underneath holds a window you drag, resize or draw to choose the range above, the y axis rescales to what is in view, and bands shade a forecast’s bounds.',
  controller: { create: 'createBrushAreaChart', from: '@uispace/core/brush-area-chart', types: ['BrushSeries', 'ChartRow'] },
  props: [
    // Series: id, label, kind ('area' or 'line'), optional color, dashed, and low/high keys for a band.
    { name: 'series', type: 'BrushSeries[]', sync: 'setSeries' },
    { name: 'data', type: 'ChartRow[]', sync: 'setData' },
    { name: 'range', type: '[number, number]', sync: 'setRange', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [{ name: 'rangeChange', type: '{ start: number; end: number; from: string; to: string }', option: 'onRangeChange' }],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      zoom: 'Show only rows from a start index to an end index.',
      reset: 'Show the whole series again.',
      toggle: 'Hide or show one series: pass its id.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'brush-area-chart', ref: 'root', ':data-dragging': "state.dragging || undefined" }, [
    legend('brush-area-chart'),
    el('div', { 'data-slot': 'brush-area-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'brush-area-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('svg', { 'data-slot': 'brush-area-chart-svg', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        el('defs', {}, [
          each('p', 'state.paths', 'p.id', el('linearGradient', { ':id': 'p.grad', x1: '0', y1: '0', x2: '0', y2: '1', '--c': 'p.color' }, [
            el('stop', { 'data-slot': 'brush-area-chart-stop-top', offset: '0' }),
            el('stop', { 'data-slot': 'brush-area-chart-stop-bottom', offset: '1' }),
          ])),
        ]),
        each('p', 'state.paths', 'p.id', el('g', { 'data-slot': 'brush-area-chart-series', ':data-off': "p.on ? undefined : ''", ':data-dashed': "p.dashed ? '' : undefined", '--c': 'p.color' }, [
          when('p.band', el('path', { 'data-slot': 'brush-area-chart-band', ':d': 'p.band' })),
          when('p.area', el('path', { 'data-slot': 'brush-area-chart-area', ':d': 'p.area', ':fill': 'p.fill' })),
          el('path', { 'data-slot': 'brush-area-chart-line', ':d': 'p.line' }),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'brush-area-chart-cursor', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
        each('r', '(state.tip?.rows ?? [])', 'r.id', el('span', { 'data-slot': 'brush-area-chart-dot', '--y': 'r.y', '--c': 'r.color' })),
        el('div', { 'data-slot': 'brush-area-chart-tip' }, [
          el('small', {}, [text("state.tip?.label ?? ''")]),
          each('r', '(state.tip?.rows ?? [])', 'r.id', el('p', { 'data-slot': 'brush-area-chart-tip-row', '--c': 'r.color' }, [
            el('i', { 'aria-hidden': 'true' }),
            el('span', {}, [text('r.label')]),
            el('b', {}, [text('r.value')]),
            when('r.range', el('em', {}, [text('r.range')])),
          ])),
        ]),
      ])),
    ]),
    el('div', { 'data-slot': 'brush-area-chart-labels', 'aria-hidden': 'true' }, [
      each('l', 'state.labels', 'l.id', el('span', { 'data-slot': 'brush-area-chart-label', '--x': "l.x + '%'" }, [text('l.label')])),
    ]),
    el('div', { 'data-slot': 'brush-area-chart-navigator', role: 'group', 'aria-label': 'Range in view', '--left': 'state.window.left', '--width': 'state.window.width' }, [
      el('svg', { 'data-slot': 'brush-area-chart-mini', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        each('m', 'state.mini', 'm.id', el('path', { 'data-slot': 'brush-area-chart-mini-line', ':d': 'm.line', '--c': 'm.color', ':data-off': "m.on ? undefined : ''" })),
      ]),
      el('div', { 'data-slot': 'brush-area-chart-window', tabindex: '0', role: 'slider', 'aria-label': 'Pan the range', ':aria-valuenow': 'state.window.start', 'aria-valuemin': '0', ':aria-valuemax': 'state.window.max', ':aria-valuetext': "state.window.from + ' to ' + state.window.to", ':data-full': "state.window.full ? '' : undefined" }),
      el('span', { 'data-slot': 'brush-area-chart-handle', 'data-edge': 'start', tabindex: '0', role: 'slider', 'aria-label': 'Start of the range', ':aria-valuenow': 'state.window.start', 'aria-valuemin': '0', ':aria-valuemax': 'state.window.max', ':aria-valuetext': 'state.window.from' }),
      el('span', { 'data-slot': 'brush-area-chart-handle', 'data-edge': 'end', tabindex: '0', role: 'slider', 'aria-label': 'End of the range', ':aria-valuenow': 'state.window.end', 'aria-valuemin': '0', ':aria-valuemax': 'state.window.max', ':aria-valuetext': 'state.window.to' }),
    ]),
    el('p', { 'data-slot': 'brush-area-chart-range', 'aria-live': 'polite' }, [
      el('span', {}, [text("state.window.from + ' – ' + state.window.to")]),
      when('!state.window.full', el('button', { type: 'button', 'data-slot': 'brush-area-chart-reset', '@click': 'controller.reset()' }, [text("'Show all'")])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-wide', before: "<div class=\"scene-chart-head\"><span><small>Solar cycle 25 forecast</small><b>Sunspot number</b></span><span class=\"scene-range\">Drag the window below</span></div>" }, imports: ['sunspotSeries', 'sunspots', 'sunspotRange', 'wholeNumber'], props: { series: 'sunspotSeries', data: 'sunspots', range: 'sunspotRange', format: 'wholeNumber' } },
})
