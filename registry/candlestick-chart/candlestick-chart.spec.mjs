import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'CandlestickChart',
  slug: 'candlestick-chart',
  description: 'Open, high, low and close per period with volume underneath: candles grow out of their opening price in turn, and a crosshair tags the close on the axis with all four prices and the change.',
  controller: { create: 'createCandlestickChart', from: '@uispace/core/candlestick-chart', types: ['Candle'] },
  props: [
    // Candles: label, open, high, low, close and an optional volume.
    { name: 'data', type: 'Candle[]', sync: 'setData' },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('figure', { 'data-slot': 'candlestick-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'candlestick-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('tick', 'state.ticks', 'tick.id', el('span', { 'data-slot': 'candlestick-chart-tick', '--y': "tick.y + '%'", 'aria-hidden': 'true' }, [text('tick.label')])),
      el('div', { 'data-slot': 'candlestick-chart-candles', 'aria-hidden': 'true' }, [
        each('c', 'state.candles', 'c.id', el('div', { 'data-slot': 'candlestick-chart-candle', ':data-up': "c.up ? '' : undefined", '--i': 'c.index', ':data-active': "c.active ? '' : undefined", ':data-dim': "c.dim ? '' : undefined" }, [
          when('c.vol', el('span', { 'data-slot': 'candlestick-chart-volume', '--v': 'c.vol' })),
          el('span', { 'data-slot': 'candlestick-chart-wick', '--top': 'c.wickTop', '--h': 'c.wickH' }),
          el('span', { 'data-slot': 'candlestick-chart-body', '--top': 'c.top', '--h': 'c.h' }),
          el('span', { 'data-slot': 'candlestick-chart-label', ':data-minor': "c.minor ? '' : undefined" }, [text('c.label')]),
        ])),
      ]),
      when('state.tip', el('div', { 'data-slot': 'candlestick-chart-cross', '--x': "(state.tip?.x ?? 0) + '%'", '--y': "(state.tip?.y ?? 0) + '%'", ':data-side': "state.tip?.side ?? 'right'", ':data-up': "state.tip?.up ? '' : undefined", 'aria-hidden': 'true' }, [
        el('span', { 'data-slot': 'candlestick-chart-price' }, [text("state.tip?.price ?? ''")]),
        el('div', { 'data-slot': 'candlestick-chart-tip' }, [
          el('small', {}, [text("state.tip?.label ?? ''")]),
          each('r', '(state.tip?.rows ?? [])', 'r.id', el('p', { 'data-slot': 'candlestick-chart-tip-row' }, [el('span', {}, [text('r.label')]), el('b', {}, [text('r.value')])])),
          el('em', {}, [text("state.tip?.change ?? ''")]),
          when('state.tip?.volume', el('span', { 'data-slot': 'candlestick-chart-tip-volume' }, [text("'Volume ' + (state.tip?.volume ?? '')")])),
        ]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>UVRS</small><b>$151.84</b></span><em class=\"scene-delta\">↑ 6.9%</em><span class=\"scene-range\">Daily, Nov</span></div>" }, imports: ['candles', 'usd', 'shuffleCandles'], state: { data: 'candles' }, props: { data: 'data', format: 'usd' }, controls: [{ label: 'New data', set: ['data', 'shuffleCandles()'] }] },
})
