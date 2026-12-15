import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'RangeAreaChart',
  slug: 'range-area-chart',
  description: 'A band from low to high with a line through the typical value: the band opens out from its middle, morphs to new data, and the point under the pointer shows its range.',
  controller: { create: 'createRangeAreaChart', from: '@uispace/core/range-area-chart', types: ['RangePoint'] },
  props: [
    // Points: label, low, high and an optional value for the line.
    { name: 'data', type: 'RangePoint[]', sync: 'setData' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'curve', type: "'smooth' | 'linear'", sync: 'setCurve', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'range-area-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'range-area-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'range-area-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('svg', { 'data-slot': 'range-area-chart-svg', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
        el('path', { 'data-slot': 'range-area-chart-band', ':d': 'state.band' }),
        el('path', { 'data-slot': 'range-area-chart-edge', ':d': 'state.upper' }),
        el('path', { 'data-slot': 'range-area-chart-edge', ':d': 'state.lower' }),
        when('state.line', el('path', { 'data-slot': 'range-area-chart-line', ':d': 'state.line' })),
      ]),
      when('state.tip', el('div', { 'data-slot': 'range-area-chart-cursor', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", 'aria-hidden': 'true' }, [
        el('span', { 'data-slot': 'range-area-chart-span', '--hi': "state.tip?.hi ?? '0%'", '--lo': "state.tip?.lo ?? '0%'" }),
        when('state.tip?.mid', el('span', { 'data-slot': 'range-area-chart-dot', '--y': "state.tip?.mid ?? '0%'" })),
        el('div', { 'data-slot': 'range-area-chart-tip' }, [
          el('small', {}, [text("state.tip?.label ?? ''")]),
          el('b', {}, [text("state.tip?.range ?? ''")]),
          when('state.tip?.value', el('span', {}, [text("(state.tip?.name ?? '') + ' ' + (state.tip?.value ?? '')")])),
        ]),
      ])),
    ]),
    el('div', { 'data-slot': 'range-area-chart-labels', 'aria-hidden': 'true' }, [
      each('l', 'state.labels', 'l.id', el('span', { 'data-slot': 'range-area-chart-label', '--x': "l.x + '%'", ':data-edge': 'l.edge', ':data-minor': "l.minor ? '' : undefined" }, [text('l.label')])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span class=\"scene-range\">Monthly averages</span></div>" }, imports: ['temperatures', 'celsius', 'shuffleRanges'], state: { data: 'temperatures' }, props: { data: 'data', label: "'Average'", format: 'celsius' }, controls: [{ label: 'New data', set: ['data', 'shuffleRanges(data)'] }] },
})
