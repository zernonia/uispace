import { defineComponent, el, slot } from '../spec.mjs'

export default defineComponent({
  name: 'TiltCard',
  slug: 'tilt-card',
  description: 'A card that turns toward the pointer in 3D, with glare where the light catches it.',
  controller: { create: 'createTiltCard', from: '@uispace/core/tilt-card', types: [] },
  // Largest tilt in degrees. Default 10.
  props: [{ name: 'max', type: 'number', sync: 'setMax', optional: true }],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'tilt-card', ref: 'root' }, [
    el('div', { 'data-slot': 'tilt-card-inner' }, [
      slot('default', null),
      el('span', { 'data-slot': 'tilt-card-glare', 'aria-hidden': 'true' }),
    ]),
  ]),
  demo: { content: '<div class="tilt-demo"><small>Membership</small><strong>uispace Team</strong><span>•••• 2027</span></div>' },
})
