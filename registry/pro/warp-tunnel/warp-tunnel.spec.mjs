import { defineComponent, el, slot } from '../../spec.mjs'

export default defineComponent({
  name: 'WarpTunnel',
  slug: 'warp-tunnel',
  description: 'A ribbed tunnel of light rushing toward the viewer; the pointer bends it, holding goes to warp.',
  controller: { create: 'createWarpTunnel', from: '@uispace/pro/warp-tunnel', types: [] },
  props: [
    // Up to three CSS colours; default the theme's primary and two partners.
    { name: 'colors', type: 'string[]', sync: 'setColors', optional: true },
    // 1 is the designed pace; 0 holds still (the pointer still answers).
    { name: 'speed', type: 'number', sync: 'setSpeed', optional: true },
  ],
  events: [],
  slots: [{ name: 'default' }],
  mount: 'root',
  template: el('div', { 'data-slot': 'warp-tunnel', ref: 'root' }, [
    el('canvas', { 'data-slot': 'warp-tunnel-canvas', 'aria-hidden': 'true' }),
    el('div', { 'data-slot': 'warp-tunnel-content' }, [slot('default', null)]),
  ]),
  demo: { content: '<strong class="pro-label">Hold for warp</strong>' },
})
