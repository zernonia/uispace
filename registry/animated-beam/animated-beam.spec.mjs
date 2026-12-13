import { defineComponent, el, text, each } from '../spec.mjs'

export default defineComponent({
  name: 'AnimatedBeam',
  slug: 'animated-beam',
  description: 'Sources, a hub and targets joined by curved paths that pulses of light run along, for “how it connects” diagrams.',
  controller: { create: 'createAnimatedBeam', from: '@uispace/core/animated-beam', types: ['BeamNode'] },
  props: [
    { name: 'from', type: 'BeamNode[]', sync: 'setFrom' },
    { name: 'to', type: 'BeamNode[]', sync: 'setTo' },
    // The hub's label.
    { name: 'hub', type: 'string', sync: 'setHub', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'animated-beam', ref: 'root' }, [
    el('svg', { 'data-slot': 'animated-beam-paths', 'aria-hidden': 'true', ':viewBox': "'0 0 ' + state.width + ' ' + state.height" }, [
      each('p', 'state.paths', 'p.id', el('g', {}, [
        el('path', { 'data-slot': 'animated-beam-path', ':d': 'p.d' }),
        el('path', { 'data-slot': 'animated-beam-pulse', ':d': 'p.d', pathLength: '100', '--delay': 'p.delay' }),
      ])),
    ]),
    el('ul', { 'data-slot': 'animated-beam-column', 'data-side': 'from' }, [
      each('n', 'state.from', 'n.id', el('li', { 'data-slot': 'animated-beam-node', 'data-side': 'from', ':data-id': 'n.id' }, [
        el('span', { 'data-slot': 'animated-beam-icon', 'aria-hidden': 'true' }, [text("n.icon ?? n.label[0]")]),
        el('span', {}, [text('n.label')]),
      ])),
    ]),
    el('div', { 'data-slot': 'animated-beam-hub' }, [text('state.hub')]),
    el('ul', { 'data-slot': 'animated-beam-column', 'data-side': 'to' }, [
      each('n', 'state.to', 'n.id', el('li', { 'data-slot': 'animated-beam-node', 'data-side': 'to', ':data-id': 'n.id' }, [
        el('span', { 'data-slot': 'animated-beam-icon', 'aria-hidden': 'true' }, [text("n.icon ?? n.label[0]")]),
        el('span', {}, [text('n.label')]),
      ])),
    ]),
  ]),
  demo: { imports: ['beamFrom', 'beamTo'], props: { from: 'beamFrom', to: 'beamTo', hub: "'uispace'" } },
})
