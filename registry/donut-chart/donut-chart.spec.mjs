import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'DonutChart',
  slug: 'donut-chart',
  description: 'Segments that sweep in around a ring; point at one, or its legend entry, to lift it and see its share in the middle.',
  controller: { create: 'createDonutChart', from: '@uispace/core/donut-chart', types: ['DonutDatum'] },
  props: [
    { name: 'data', type: 'DonutDatum[]', sync: 'setData' },
    // The caption under the total.
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      focus: 'Lift one segment and show its share: pass its id, or null to clear.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'donut-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'donut-chart-ring' }, [
      el('svg', { viewBox: '0 0 100 100', role: 'img', ':aria-label': 'state.summary' }, [
        el('circle', { 'data-slot': 'donut-chart-track', cx: '50', cy: '50', r: '40' }),
        each('seg', 'state.segments', 'seg.id',
          el('circle', { 'data-slot': 'donut-chart-segment', role: 'presentation', cx: '50', cy: '50', r: '40', ':stroke-dasharray': 'seg.dash', ':stroke-dashoffset': 'seg.offset', ':data-active': "seg.active ? '' : undefined", ':data-dim': "seg.dim ? '' : undefined", '--seg-color': 'seg.color', '@pointerenter': 'controller.focus(seg.id)', '@pointerleave': 'controller.focus(null)' })),
      ]),
      el('div', { 'data-slot': 'donut-chart-center', 'aria-hidden': 'true' }, [
        el('b', {}, [text('state.center')]),
        el('small', {}, [text('state.caption')]),
      ]),
    ]),
    el('ul', { 'data-slot': 'donut-chart-legend' }, [
      each('seg', 'state.segments', 'seg.id',
        el('li', {}, [
          el('button', { type: 'button', 'data-slot': 'donut-chart-key', ':data-dim': "seg.dim ? '' : undefined", '--seg-color': 'seg.color', '@pointerenter': 'controller.focus(seg.id)', '@pointerleave': 'controller.focus(null)', '@focus': 'controller.focus(seg.id)', '@blur': 'controller.focus(null)' }, [
            el('i', { 'aria-hidden': 'true' }),
            el('span', {}, [text('seg.label')]),
            el('small', {}, [text('seg.share')]),
          ]),
        ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart scene-chart-narrow', before: "<div class=\"scene-chart-head\"><span><small>Traffic sources</small><b>9,640</b></span><em class=\"scene-delta\">↑ 3.2%</em><span class=\"scene-range\">This week</span></div>" }, imports: ['traffic'], props: { data: 'traffic', label: "'Visits'" } },
})
