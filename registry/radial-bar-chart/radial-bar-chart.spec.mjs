import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'RadialBarChart',
  slug: 'radial-bar-chart',
  description: 'Each value an arc on its own ring: the arcs sweep round as the chart appears and ease to new values; pointing at an entry lifts its ring and shows it in the middle.',
  controller: { create: 'createRadialBarChart', from: '@uispace/core/radial-bar-chart', types: ['RadialDatum'] },
  props: [
    // Rings from the outside in: label, value, and an optional max and colour.
    { name: 'data', type: 'RadialDatum[]', sync: 'setData' },
    // The value of a full ring, for rings without their own max.
    { name: 'max', type: 'number', sync: 'setMax', optional: true },
    // The caption in the middle when nothing is chosen.
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      highlight: 'Lift one ring and show its value: pass its label, or null to clear.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'radial-bar-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'radial-bar-chart-plot', role: 'img', ':aria-label': 'state.summary' }, [
      el('svg', { 'data-slot': 'radial-bar-chart-svg', viewBox: '0 0 200 200', 'aria-hidden': 'true' }, [
        each('r', 'state.rings', 'r.id', el('g', { 'data-slot': 'radial-bar-chart-ring', ':data-active': "r.active ? '' : undefined", ':data-dim': "r.dim ? '' : undefined", '--c': 'r.color' }, [
          el('circle', { 'data-slot': 'radial-bar-chart-track', cx: '100', cy: '100', ':r': 'r.r', ':stroke-width': 'r.width', ':stroke-dasharray': 'r.track' }),
          el('circle', { 'data-slot': 'radial-bar-chart-arc', cx: '100', cy: '100', ':r': 'r.r', ':stroke-width': 'r.width', ':stroke-dasharray': 'r.dash' }),
        ])),
      ]),
      el('div', { 'data-slot': 'radial-bar-chart-center', 'aria-hidden': 'true' }, [el('b', {}, [text('state.center')]), el('small', {}, [text('state.caption')])]),
    ]),
    el('ul', { 'data-slot': 'radial-bar-chart-legend' }, [
      each('r', 'state.rings', 'r.id', el('li', {}, [
        el('button', { type: 'button', 'data-slot': 'radial-bar-chart-entry', '--c': 'r.color', ':data-active': "r.active ? '' : undefined", '@pointerenter': 'controller.highlight(r.id)', '@pointerleave': 'controller.highlight(null)', '@focus': 'controller.highlight(r.id)', '@blur': 'controller.highlight(null)' }, [
          el('i', { 'aria-hidden': 'true' }),
          el('span', {}, [text('r.label')]),
          el('b', {}, [text('r.value')]),
          el('small', {}, [text('r.share')]),
        ]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-narrow', before: "<div class=\"scene-chart-head\"><span><small>Quarterly goals</small><b>3 of 4</b></span><span class=\"scene-range\">On track</span></div>" }, imports: ['goals', 'shuffleGoals'], state: { data: 'goals' }, props: { data: 'data', label: "'On track'" }, controls: [{ label: 'New data', set: ['data', 'shuffleGoals(data)'] }] },
})
