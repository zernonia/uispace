import { defineComponent, el, text, each, when } from '../spec.mjs'

export default defineComponent({
  name: 'LogosMarquee',
  slug: 'logos-marquee',
  block: 'Logos',
  description: 'Customer names in a strip that scrolls on its own, fading at both edges and pausing under the pointer.',
  controller: { create: 'createLogosMarquee', from: '@uispace/core/blocks/logos-marquee', types: ['Logo'] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'logos', type: 'Logo[]', sync: 'setLogos' },
    // Seconds for one full loop.
    { name: 'duration', type: 'number', sync: 'setDuration', optional: true },
  ],
  events: [],
  slots: [],
  mount: 'root',
  template: el('section', { 'data-slot': 'logos-marquee', 'data-block': '', ref: 'root', '--duration': 'state.duration' }, [
    when('state.heading', el('p', { 'data-slot': 'logos-marquee-heading' }, [text('state.heading')])),
    el('div', { 'data-slot': 'logos-marquee-viewport' }, [
      el('ul', { 'data-slot': 'logos-marquee-track' }, [
        each('c', 'state.cells', 'c.id', el('li', { 'data-slot': 'logos-marquee-logo', ':aria-hidden': "c.copy ? 'true' : undefined" }, [when('c.src', el('img', { 'data-slot': 'logo-image', ':src': 'c.src', ':alt': 'c.name', draggable: 'false', decoding: 'async' }), el('span', { 'data-slot': 'logo-mark' }, [el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, [el('path', { ':d': 'c.mark', 'fill-rule': 'evenodd' })]), text('c.name')]))])),
      ]),
    ]),
  ]),
  demo: { imports: ['logoNames'], props: { heading: "'Trusted by teams shipping every day'", logos: 'logoNames' } },
})
