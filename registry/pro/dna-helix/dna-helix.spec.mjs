import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'DnaHelix',
  slug: 'dna-helix',
  description: 'A double helix of glossy beads and rungs; the pointer tilts it and holding unwinds it.',
  controller: { create: 'createDnaHelix', from: '@uispace/pro/dna-helix', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'dna-helix', ref: 'root' }, [
    el('canvas', { 'data-slot': 'dna-helix-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'dna-helix-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold to unwind</strong>' },
})
