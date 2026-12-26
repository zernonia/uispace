import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'ScrollBeam',
  slug: 'scroll-beam',
  description: 'A line of light that draws itself down the page as you read, lighting each stop as it passes.',
  controller: { create: 'createScrollBeam', from: '@uispace/core/scroll-beam', types: ['BeamStop'] },
  props: [
    { name: 'stops', type: 'BeamStop[]', sync: 'setStops' },
    // Where in the view the light sits: 0 the top, 1 the bottom.
    { name: 'at', type: 'number', sync: 'setAt', optional: true },
    { name: 'label', type: 'string', sync: 'setLabel', optional: true },
  ],
  events: [{ name: 'reach', type: '{ id: string; index: number }', option: 'onReach' }],
  slots: [],
  mount: 'root',
  template: el('div', { 'data-slot': 'scroll-beam', ref: 'root' }, [
    el('svg', { 'data-slot': 'scroll-beam-line', 'aria-hidden': 'true', width: '40', ':height': 'state.height' }, [
      el('path', { 'data-slot': 'scroll-beam-track', ':d': 'state.d' }),
      el('path', { 'data-slot': 'scroll-beam-light', ':d': 'state.d' }),
      el('g', { 'data-slot': 'scroll-beam-head' }, [el('circle', { r: '9' }), el('circle', { r: '4' })]),
    ]),
    el('ol', { 'data-slot': 'scroll-beam-stops', ':aria-label': 'state.label' }, [
      each('x', 'state.stops', 'x.id', el('li', { 'data-slot': 'scroll-beam-stop', ':data-on': "x.on ? '' : undefined" }, [
        el('span', { 'data-slot': 'scroll-beam-dot', 'aria-hidden': 'true' }),
        el('div', {}, [when('x.label', el('small', {}, [text('x.label')])), el('h3', {}, [text('x.title')]), when('x.text', el('p', {}, [text('x.text')])), when('x.image', el('img', { ':src': 'x.image', alt: '', decoding: 'async' }))]),
      ])),
    ]),
  ]),
  demo: { scene: { class: 'scene-scroll' }, imports: ['beamStops'], props: { stops: 'beamStops', label: "'From grape to glass'" }, events: { reach: '`Reached stop ${e.index + 1}`' } },
})
