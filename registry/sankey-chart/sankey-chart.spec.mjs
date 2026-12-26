import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'SankeyChart',
  slug: 'sankey-chart',
  description: 'Where an amount comes from and where it goes, as ribbons as wide as their share. Point at a stop and light travels along everything that runs through it.',
  controller: { create: 'createSankeyChart', from: '@uispace/core/sankey-chart', types: ['SankeyStop', 'SankeyFlow'] },
  props: [
    { name: 'stops', type: 'SankeyStop[]', sync: 'setStops' },
    // Each from one stop to another, with an amount.
    { name: 'flows', type: 'SankeyFlow[]', sync: 'setFlows' },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
    { name: 'format', type: 'Intl.NumberFormatOptions', sync: 'setFormat', optional: true },
  ],
  events: [{ name: 'pick', type: '{ stop: SankeyStop }', option: 'onPick' }],
  slots: [],
  agent: { actions: { highlight: 'Light a stop and what runs through it: pass its id, or "" to clear.', pick: 'Choose a stop: pass its id.' } },
  mount: 'root',
  template: el('figure', { 'data-slot': 'sankey-chart', ref: 'root', role: 'group', ':aria-label': 'state.summary', ':data-shown': "state.shown ? '' : undefined", ':data-busy': "state.busy ? '' : undefined", '@pointerleave': "controller.highlight('')" }, [
    el('svg', { 'data-slot': 'sankey-chart-flows', viewBox: '0 0 1000 460', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, [
      each('l', 'state.links', 'l.id', el('g', { 'data-slot': 'sankey-chart-flow', ':data-lit': "l.lit ? '' : undefined", ':data-dim': "l.dim ? '' : undefined", '--c': 'l.color', '--late': 'l.late', '@pointerenter': 'controller.highlight(l.id)' }, [
        el('path', { ':d': 'l.d', ':stroke-width': 'l.w' }),
        el('path', { 'data-beam': '', ':d': 'l.d', ':stroke-width': 'l.w', pathLength: '100' }),
      ])),
    ]),
    each('s', 'state.stops', 's.id', el('button', { type: 'button', 'data-slot': 'sankey-chart-stop', ':aria-label': 's.aria', ':data-end': "s.end ? '' : undefined", ':data-lit': "s.lit ? '' : undefined", ':data-dim': "s.dim ? '' : undefined", '--c': 's.color', '--x': 's.x', '--y': 's.y', '--h': 's.h', '@pointerenter': 'controller.highlight(s.id)', '@focus': 'controller.highlight(s.id)', '@blur': "controller.highlight('')", '@click': 'controller.pick(s.id)' }, [
      el('i', { 'aria-hidden': 'true' }),
      el('span', {}, [text('s.label')]),
      el('b', {}, [text('s.value')]),
    ])),
    when('state.tip', el('div', { 'data-slot': 'sankey-chart-tip', 'aria-hidden': 'true', '--x': 'state.tip?.x', '--y': 'state.tip?.y', '--c': 'state.tip?.color' }, [el('small', {}, [text('state.tip?.title')]), el('b', {}, [text('state.tip?.value')]), el('small', {}, [text('state.tip?.share')])])),
  ]),
  demo: {
    scene: { class: 'scene-chart scene-chart-wide', before: '<div class="scene-chart-head"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span class="scene-range">Point at a stop</span></div>' },
    imports: ['ticketStops', 'ticketFlows', 'ticketWinter', 'euro'],
    state: { flows: 'ticketFlows', season: "'summer'" },
    props: { stops: 'ticketStops', flows: 'flows', label: "'One ferry ticket'", format: 'euro' },
    events: { pick: '`${e.stop.label}`' },
    controls: [{ label: 'Summer', set: ['flows', 'ticketFlows'] }, { label: 'Winter', set: ['flows', 'ticketWinter'] }],
  },
})
