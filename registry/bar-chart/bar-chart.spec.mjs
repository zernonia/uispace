import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'BarChart',
  slug: 'bar-chart',
  description: 'Bars that grow in one after another on a rounded scale, with the value over the bar you point at.',
  controller: { create: 'createBarChart', from: '@uiverse/core/bar-chart', types: ['ChartDatum'] },
  props: [
    { name: 'data', type: 'ChartDatum[]', sync: 'setData' },
    // Intl.NumberFormat options for values and the scale.
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'bar-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'bar-chart-grid', 'aria-hidden': 'true' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'bar-chart-tick' }, [text('tick.label')])),
    ]),
    el('div', { 'data-slot': 'bar-chart-bars', role: 'list' }, [
      each('bar', 'state.bars', 'bar.id',
        el('div', { 'data-slot': 'bar-chart-col', role: 'listitem', tabindex: '0', ':aria-label': 'bar.aria', '--pct': 'bar.pct', '--i': 'bar.index' }, [
          el('span', { 'data-slot': 'bar-chart-bar', 'aria-hidden': 'true' }, [
            el('span', { 'data-slot': 'bar-chart-value' }, [text('bar.value')]),
          ]),
          el('span', { 'data-slot': 'bar-chart-label', 'aria-hidden': 'true' }, [text('bar.label')]),
        ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>New subscriptions</small><b>1,906</b></span><em class=\"scene-delta\">↑ 21%</em><span class=\"scene-range\">Last 6 months</span></div>" }, imports: ['monthly', 'shuffle'], state: { data: 'monthly' }, props: { data: 'data' }, controls: [{ label: 'New data', set: ['data', 'shuffle(data)'] }] },
})
