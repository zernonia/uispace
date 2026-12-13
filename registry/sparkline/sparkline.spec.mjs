import { defineComponent, el } from '../spec.mjs'

export default defineComponent({
  name: 'Sparkline',
  slug: 'sparkline',
  description: 'A word-sized trend line for tables and stat cards: it draws itself in, ends on a dot that breathes, and colours itself by direction.',
  controller: { create: 'createSparkline', from: '@uispace/core/sparkline', types: [] },
  props: [
    { name: 'data', type: 'number[]', sync: 'setData' },
    // Read out with the trend, e.g. "Revenue: up from 12 to 18".
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'tone', type: "'auto' | 'neutral' | 'up' | 'down'", sync: 'setTone', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('span', { 'data-slot': 'sparkline', ref: 'root', role: 'img', ':aria-label': 'state.aria', ':data-tone': 'state.tone' }, [
    el('svg', { 'data-slot': 'sparkline-svg', viewBox: '0 0 100 32', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
      el('path', { 'data-slot': 'sparkline-area', ':d': 'state.area' }),
      el('path', { 'data-slot': 'sparkline-line', ':d': 'state.line' }),
    ]),
    el('span', { 'data-slot': 'sparkline-dot', '--x': 'state.dotX', '--y': 'state.dotY', 'aria-hidden': 'true' }),
  ]),
  demo: { scene: { class: 'scene-kpi', before: "<span class=\"scene-who\"><small>Signups this week</small><b class=\"scene-big\">1,284</b><em class=\"scene-delta\">↑ 18%</em></span>" }, imports: ['sparkSets'], props: { data: 'sparkSets[0]', label: "'Signups this week'" } },
})
