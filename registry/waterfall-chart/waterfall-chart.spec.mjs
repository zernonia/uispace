import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'WaterfallChart',
  slug: 'waterfall-chart',
  description: 'How a starting figure becomes the final one: each change floats from the running total, rising or falling in turn, connectors carry the level across, and totals stand on the baseline.',
  controller: { create: 'createWaterfallChart', from: '@uispace/core/waterfall-chart', types: ['WaterfallStep'] },
  props: [
    // Steps: label and value (a change); or total: true for the running total (with a value, a new level).
    { name: 'data', type: 'WaterfallStep[]', sync: 'setData' },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'waterfall-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'waterfall-chart-key', 'aria-hidden': 'true' }, [
      el('span', { 'data-kind': 'up' }, [text("'Increase'")]),
      el('span', { 'data-kind': 'down' }, [text("'Decrease'")]),
      el('span', { 'data-kind': 'total' }, [text("'Total'")]),
    ]),
    el('div', { 'data-slot': 'waterfall-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary', '--zero': 'state.zero', ':data-shown': "state.shown ? '' : undefined" }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'waterfall-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('div', { 'data-slot': 'waterfall-chart-steps', 'aria-hidden': 'true' }, [
        each('s', 'state.steps', 's.id', el('div', { 'data-slot': 'waterfall-chart-step', ':data-kind': 's.kind', '--i': 's.index', ':data-active': "s.active ? '' : undefined", ':data-dim': "s.dim ? '' : undefined" }, [
          el('span', { 'data-slot': 'waterfall-chart-bar', '--top': 's.top', '--h': 's.h' }, [el('b', {}, [text('s.value')])]),
          when('s.link', el('i', { 'data-slot': 'waterfall-chart-link', '--y': 's.link' })),
          el('span', { 'data-slot': 'waterfall-chart-label' }, [text('s.label')]),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'waterfall-chart-tip', '--x': "(state.tip?.x ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", ':data-kind': "state.tip?.kind ?? ''", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        el('b', {}, [text("state.tip?.change ?? ''")]),
        el('span', {}, [text("'Running total ' + (state.tip?.total ?? '')")]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>From revenue to profit</small><b>$92k</b></span><span class=\"scene-range\">Q3, in thousands</span></div>" }, imports: ['profitBridge', 'shuffleSteps', 'usdWhole'], state: { data: 'profitBridge' }, props: { data: 'data', format: 'usdWhole' }, controls: [{ label: 'New data', set: ['data', 'shuffleSteps(data)'] }] },
})
