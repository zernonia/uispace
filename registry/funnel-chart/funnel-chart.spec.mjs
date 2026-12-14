import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'FunnelChart',
  slug: 'funnel-chart',
  description: 'Stages as bars as wide as their share of the first, growing out from the centre one after another, with the conversion between each pair.',
  controller: { create: 'createFunnelChart', from: '@uispace/core/funnel-chart', types: ['ChartDatum'] },
  props: [
    // Stages from the top of the funnel down: label and value.
    { name: 'data', type: 'ChartDatum[]', sync: 'setData' },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      highlight: 'Light one stage by its index; -1 clears it.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'funnel-chart', ref: 'root' }, [
    el('ol', { 'data-slot': 'funnel-chart-stages' }, [
      each('st', 'state.stages', 'st.id', el('li', { 'data-slot': 'funnel-chart-stage', '--i': 'st.index', '--w': 'st.width' }, [
        when('st.step', el('p', { 'data-slot': 'funnel-chart-step' }, [el('b', {}, [text('st.step')]), ' continue · ', text('st.drop')])),
        el('div', { 'data-slot': 'funnel-chart-row' }, [
          el('span', { 'data-slot': 'funnel-chart-label' }, [text('st.label')]),
          el('span', { 'data-slot': 'funnel-chart-track', 'aria-hidden': 'true' }, [el('span', { 'data-slot': 'funnel-chart-bar' })]),
          el('span', { 'data-slot': 'funnel-chart-value' }, [el('b', {}, [text('st.value')]), el('small', {}, [text('st.of')])]),
        ]),
      ])),
    ]),
    when('state.overall', el('figcaption', { 'data-slot': 'funnel-chart-overall' }, [text("state.overall + ' of the first stage reach the last'")])),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Sign-up funnel</small><b>3.0%</b></span><em class=\"scene-delta\">↑ 0.4 pts</em><span class=\"scene-range\">Visit to paid</span></div>" }, imports: ['signupFunnel', 'shuffleFunnel'], state: { data: 'signupFunnel' }, props: { data: 'data' }, controls: [{ label: 'New data', set: ['data', 'shuffleFunnel(data)'] }] },
})
