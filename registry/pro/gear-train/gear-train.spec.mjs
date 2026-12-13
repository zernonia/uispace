import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'GearTrain',
  slug: 'gear-train',
  description: 'Brass and steel gears meshing on a dark plate, each turning at the speed its teeth demand; the pointer drives them and a click reverses the train.',
  controller: { create: 'createGearTrain', from: '@uispace/pro/gear-train', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'gear-train', ref: 'root' }, [
    el('canvas', { 'data-slot': 'gear-train-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'gear-train-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Drive the gears</strong>' },
})
