import { defineComponent, el, text, each, when } from '../spec.mjs'

const ARC = 'M20,100 A80,80 0 0 1 180,100'
// The zones run on a thin ring just outside the dial.
const OUTER = 'M6,100 A94,94 0 0 1 194,100'

export default defineComponent({
  name: 'GaugeChart',
  slug: 'gauge-chart',
  description: 'A half dial with coloured zones: the needle springs to the value, overshooting a touch like a real one, and the number counts to match.',
  controller: { create: 'createGaugeChart', from: '@uispace/core/gauge-chart', types: ['GaugeZone'] },
  props: [
    { name: 'value', type: 'number', sync: 'setValue' },
    { name: 'min', type: 'number', sync: 'setMin', optional: true },
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
    // What the value measures, shown under it and read out with it.
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    // Coloured bands along the dial, each up to a value: good, warn, bad or neutral.
    { name: 'zones', type: 'GaugeZone[]', sync: 'setZones', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'gauge-chart', ref: 'root', role: 'meter', ':aria-label': "state.label || 'Gauge'", ':aria-valuenow': 'state.valueNow', ':aria-valuemin': 'state.valueMin', ':aria-valuemax': 'state.valueMax', ':aria-valuetext': 'state.valueText', ':data-tone': 'state.tone' }, [
    el('svg', { 'data-slot': 'gauge-chart-svg', viewBox: '0 0 200 112', 'aria-hidden': 'true' }, [
      el('path', { 'data-slot': 'gauge-chart-track', d: ARC }),
      each('z', 'state.arcs', 'z.id', el('path', { 'data-slot': 'gauge-chart-zone', d: OUTER, pathLength: '100', ':data-tone': 'z.tone', ':stroke-dasharray': 'z.dash', ':stroke-dashoffset': 'z.offset' })),
      el('path', { 'data-slot': 'gauge-chart-fill', d: ARC, pathLength: '100', ':stroke-dasharray': 'state.fill' }),
      el('g', { 'data-slot': 'gauge-chart-needle', '--a': 'state.angle' }, [el('line', { x1: '100', y1: '100', x2: '100', y2: '34' }), el('circle', { cx: '100', cy: '100', r: '7' })]),
    ]),
    el('div', { 'data-slot': 'gauge-chart-readout', 'aria-hidden': 'true' }, [
      el('b', {}, [text('state.text')]),
      when('state.label', el('small', {}, [text('state.label')])),
    ]),
    el('div', { 'data-slot': 'gauge-chart-range', 'aria-hidden': 'true' }, [el('span', {}, [text('state.min')]), el('span', {}, [text('state.max')])]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-gauge', before: "<div class=\"scene-chart-head\"><span><small>Hollow Oak Coffee</small><b>Account health</b></span><span class=\"scene-range\">Updated 5m ago</span></div>" }, imports: ['gaugeZones', 'nextScore'], state: { value: '72' }, props: { value: 'value', label: "'Health score'", zones: 'gaugeZones' }, controls: [{ label: 'New value', set: ['value', 'nextScore(value)'] }] },
})
