import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'SunburstChart',
  slug: 'sunburst-chart',
  description: 'A hierarchy as rings that sweep open: pointing at a segment lights its path to the centre and shows its share, and a segment with children opens to fill the circle while the rest morph away.',
  controller: { create: 'createSunburstChart', from: '@uispace/core/sunburst-chart', types: ['SunburstNode'] },
  props: [
    // Nodes: label and value, or label and children; three levels show at a time.
    { name: 'data', type: 'SunburstNode[]', sync: 'setData' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      highlight: 'Light a segment’s path: pass its id, or "" to clear.',
      open: 'Open a segment that has children: pass its id.',
      back: 'Go one level back out.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'sunburst-chart', ref: 'root', ':data-focused': "state.focused ? '' : undefined" }, [
    el('div', { 'data-slot': 'sunburst-chart-plot', role: 'group', ':aria-label': 'state.summary' }, [
      el('svg', { 'data-slot': 'sunburst-chart-svg', viewBox: '0 0 200 200', 'aria-hidden': 'true', '@pointerleave': "controller.highlight('')" }, [
        each('g', 'state.segments', 'g.id', el('path', { 'data-slot': 'sunburst-chart-segment', 'aria-hidden': 'true', ':d': 'g.d', '--c': 'g.color', ':data-depth': 'g.depth', ':data-open': "g.open ? '' : undefined", ':data-lit': "g.lit ? '' : undefined", ':data-dim': "g.dim ? '' : undefined", '@pointerenter': 'controller.highlight(g.id)', '@click': 'controller.open(g.id)' })),
      ]),
      el('button', { type: 'button', 'data-slot': 'sunburst-chart-center', ':disabled': '!state.focused', '@click': 'controller.back()' }, [
        when('state.focused', el('span', { 'data-slot': 'sr-only' }, ['Back out of ', text('state.crumbs'), ': '])),
        el('small', {}, [text('state.center.label')]),
        el('b', {}, [text('state.center.value')]),
        when('state.center.share', el('span', {}, [text('state.center.share')])),
      ]),
    ]),
    el('div', { 'data-slot': 'sunburst-chart-side' }, [
      el('p', { 'data-slot': 'sunburst-chart-crumbs', 'aria-live': 'polite' }, [text('state.crumbs')]),
      el('ul', { 'data-slot': 'sunburst-chart-legend' }, [
        each('l', 'state.legend', 'l.id', el('li', {}, [
          el('button', { type: 'button', 'data-slot': 'sunburst-chart-entry', '--c': 'l.color', ':data-lit': "l.lit ? '' : undefined", ':aria-disabled': "l.open ? undefined : 'true'", '@pointerenter': 'controller.highlight(l.id)', '@pointerleave': "controller.highlight('')", '@focus': 'controller.highlight(l.id)', '@blur': "controller.highlight('')", '@click': 'controller.open(l.id)' }, [
            el('i', { 'aria-hidden': 'true' }),
            el('span', {}, [text('l.label')]),
            el('b', {}, [text('l.share')]),
          ]),
        ])),
      ]),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Spend by team</small><b>$1.94M</b></span><span class=\"scene-range\">Click a ring to open it</span></div>" }, imports: ['spendTree', 'shuffleTree', 'usdCompact'], state: { data: 'spendTree' }, props: { data: 'data', label: "'All spend'", format: 'usdCompact' }, controls: [{ label: 'New data', set: ['data', 'shuffleTree(data)'] }] },
})
