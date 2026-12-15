import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'PyramidChart',
  slug: 'pyramid-chart',
  description: 'Two sides compared row by row on one scale, like a population pyramid: bars grow out from a centre column of labels, the row under the pointer lights with both values and the gap, and a side heading toggles it.',
  controller: { create: 'createPyramidChart', from: '@uispace/core/pyramid-chart', types: ['PyramidRow'] },
  props: [
    // Rows: label, left and right.
    { name: 'data', type: 'PyramidRow[]', sync: 'setData' },
    { name: 'left', type: 'string', sync: 'setLeft', optional: true },
    { name: 'right', type: 'string', sync: 'setRight', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      toggle: 'Hide or show one side: pass "left" or "right". One always stays.',
    },
  },
  mount: 'root',
  template: el('figure', { 'data-slot': 'pyramid-chart', ref: 'root' }, [
    el('div', { 'data-slot': 'pyramid-chart-sides', role: 'group', 'aria-label': 'Sides' }, [
      each('s', 'state.sides', 's.id', el('button', { type: 'button', 'data-slot': 'pyramid-chart-side', ':data-side': 's.id', '--c': 's.color', ':aria-pressed': "s.on ? 'true' : 'false'", '@click': 'controller.toggle(s.id)' }, [
        el('i', { 'aria-hidden': 'true' }),
        el('span', {}, [text('s.label')]),
        el('b', {}, [text('s.total')]),
      ])),
    ]),
    el('div', { 'data-slot': 'pyramid-chart-plot', tabindex: '0', role: 'application', 'aria-roledescription': 'chart', ':aria-label': 'state.summary' }, [
      each('r', 'state.rows', 'r.id', el('div', { 'data-slot': 'pyramid-chart-row', '--i': 'r.index', ':data-active': "r.active ? '' : undefined", ':data-dim': "r.dim ? '' : undefined" }, [
        el('div', { 'data-slot': 'pyramid-chart-half', 'data-side': 'left' }, [el('span', { 'data-slot': 'pyramid-chart-bar', '--w': 'r.left' }, [el('b', {}, [text('r.leftValue')])])]),
        el('span', { 'data-slot': 'pyramid-chart-label' }, [text('r.label')]),
        el('div', { 'data-slot': 'pyramid-chart-half', 'data-side': 'right' }, [el('span', { 'data-slot': 'pyramid-chart-bar', '--w': 'r.right' }, [el('b', {}, [text('r.rightValue')])])]),
      ])),
      when('state.tip', el('div', { 'data-slot': 'pyramid-chart-tip', '--y': "(state.tip?.y ?? 0) + '%'", 'aria-hidden': 'true' }, [
        el('small', {}, [text("state.tip?.label ?? ''")]),
        each('t', '(state.tip?.rows ?? [])', 't.id', el('p', { 'data-slot': 'pyramid-chart-tip-row', '--c': 't.color' }, [el('i', {}), el('span', {}, [text('t.label')]), el('b', {}, [text('t.value')])])),
        el('em', {}, [text("state.tip?.diff ?? ''")]),
      ])),
    ]),
    el('div', { 'data-slot': 'pyramid-chart-axis', 'aria-hidden': 'true' }, [
      el('div', { 'data-side': 'left' }, [each('t', 'state.ticks', 't.id', el('span', { '--at': 't.at' }, [text('t.label')]))]),
      el('div', { 'data-side': 'right' }, [each('t', 'state.ticks', 't.id', el('span', { '--at': 't.at' }, [text('t.label')]))]),
    ]),
  ]),
  demo: { scene: { class: 'scene-chart', before: "<div class=\"scene-chart-head\"><span><small>Population by age</small><b>8.9k</b></span><span class=\"scene-range\">Census 2026</span></div>" }, imports: ['populationRows', 'shufflePairs'], state: { data: 'populationRows' }, props: { data: 'data', left: "'Men'", right: "'Women'" }, controls: [{ label: 'New data', set: ['data', 'shufflePairs(data)'] }] },
})
