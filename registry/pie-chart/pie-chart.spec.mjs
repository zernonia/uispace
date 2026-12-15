import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PieChart',
  slug: 'pie-chart',
  description: 'Slices open like a fan as the chart appears and re-divide smoothly on new data; pointing at a slice or its entry pulls it out and shows its share.',
  controller: { create: 'createPieChart', from: '@uispace/core/pie-chart', types: ['PieDatum'] },
  props: [
    { name: 'data', type: 'PieDatum[]', sync: 'setData' },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      highlight: 'Pull out one slice and show its share by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'pie-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'pie-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      el('svg', { 'data-slot': 'pie-chart-svg', viewBox: '0 0 200 200', 'aria-hidden': 'true' }, [
        each('s', 'state.slices', 's.id', el('path', { 'data-slot': 'pie-chart-slice', ':d': 's.path', '--c': 's.color', '--dx': 's.dx', '--dy': 's.dy', ':data-active': "s.active ? '' : undefined", ':data-dim': "s.dim ? '' : undefined" })),
      ]),
      when('state.tip', el('div', { 'data-slot': 'pie-chart-tip', 'aria-hidden': 'true' }, [el('small', {}, [text("state.tip?.label ?? ''")]), el('b', {}, [text("state.tip?.share ?? ''")]), el('span', {}, [text("state.tip?.value ?? ''")])])),
    ]),
    el('ul', { 'data-slot': 'pie-chart-legend' }, [
      each('s', 'state.slices', 's.id', el('li', {}, [
        el('button', { type: 'button', 'data-slot': 'pie-chart-entry', '--c': 's.color', ':data-active': "s.active ? '' : undefined", '@pointerenter': 'controller.highlight(s.index)', '@pointerleave': 'controller.highlight(-1)', '@focus': 'controller.highlight(s.index)', '@blur': 'controller.highlight(-1)' }, [
          el('i', { 'aria-hidden': 'true' }),
          el('span', {}, [text('s.label')]),
          el('b', {}, [text('s.share')]),
        ]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-narrow', before: "<div class=\"scene-chart-head\"><span><small>Browsers</small><b>52,300</b></span><span class=\"scene-range\">Sessions, May</span></div>" }, imports: ['browsers', 'shuffle'], state: { data: 'browsers' }, props: { data: 'data' }, controls: [{ label: 'New data', set: ['data', 'shuffle(data)'] }] },
})
